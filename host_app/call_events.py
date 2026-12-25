import flask
import flask_login
from flask_socketio import emit, join_room
from project.settings import socketio
from classroom_app.models import GroupClass

active_calls = {}
call_members = {}


def call_identity(classroom_id):
    user = flask_login.current_user
    role = flask.session.get("user_role")
    classroom = GroupClass.query.get(classroom_id)
    if not classroom or not user.is_authenticated:
        return None
    if role == "teacher" and classroom.teacher_id == user.id:
        return {"role": role, "name": f"{user.surname} {user.name}", "user_id": user.id}
    if role == "student" and user.my_class_id == classroom.id:
        return {"role": role, "name": f"{user.surname} {user.name}", "user_id": user.id}
    return None


@socketio.on("call_start")
def start_call(data):
    classroom_id = int(data.get("classroom_id", 0))
    identity = call_identity(classroom_id)
    if not identity or identity["role"] != "teacher":
        emit("call_error", {"message": "Немає доступу до дзвінка"})
        return
    current = active_calls.get(classroom_id)
    if current and current.get("active"):
        if current.get("teacher_id") != identity["user_id"]:
            emit("call_error", {"message": "Зараз уже триває дзвінок"})
            return
        old_sid = current.get("teacher")
        if old_sid:
            call_members.get(classroom_id, {}).pop(old_sid, None)
            socketio.emit("call_peer_left", {"id": old_sid}, room=f"call_{classroom_id}")
    else:
        call_members[classroom_id] = {}
    active_calls[classroom_id] = {
        "active": True,
        "teacher": flask.request.sid,
        "teacher_id": identity["user_id"]
    }
    join_call({"classroom_id": classroom_id})


@socketio.on("call_join")
def join_call(data):
    classroom_id = int(data.get("classroom_id", 0))
    identity = call_identity(classroom_id)
    if not identity:
        emit("call_error", {"message": "Немає доступу до дзвінка"})
        return
    if not active_calls.get(classroom_id, {}).get("active"):
        emit("call_error", {"message": "Зараз немає активного дзвінка"})
        return
    sid = flask.request.sid
    room = f"call_{classroom_id}"
    members = call_members.setdefault(classroom_id, {})
    previous_sessions = [
        peer_id for peer_id, member in members.items()
        if member.get("role") == identity["role"] and member.get("user_id") == identity["user_id"]
    ]
    for peer_id in previous_sessions:
        members.pop(peer_id, None)
        socketio.emit("call_peer_left", {"id": peer_id}, room=room)
    peers = [{"id": peer_id, **member} for peer_id, member in members.items()]
    members[sid] = identity
    join_room(room)
    emit("call_joined", {"self_id": sid, "peers": peers, "role": identity["role"]})
    socketio.emit("call_peer_joined", {"id": sid, **identity}, room=room, include_self=False)


@socketio.on("call_signal")
def relay_call_signal(data):
    classroom_id = int(data.get("classroom_id", 0))
    sid = flask.request.sid
    members = call_members.get(classroom_id, {})
    target = data.get("target")
    if sid not in members or target not in members:
        return
    socketio.emit("call_signal", {"sender": sid, "description": data.get("description"), "candidate": data.get("candidate")}, to=target)


@socketio.on("call_leave")
def leave_call(data):
    classroom_id = int(data.get("classroom_id", 0))
    sid = flask.request.sid
    members = call_members.get(classroom_id, {})
    call = active_calls.get(classroom_id)
    if call and call.get("teacher") == sid:
        active_calls.pop(classroom_id, None)
        call_members.pop(classroom_id, None)
        socketio.emit("call_ended", {}, room=f"call_{classroom_id}")
        return
    if sid in members:
        del members[sid]
        socketio.emit("call_peer_left", {"id": sid}, room=f"call_{classroom_id}")


@socketio.on("disconnect")
def call_disconnect():
    sid = flask.request.sid
    for classroom_id, members in list(call_members.items()):
        if sid in members:
            del members[sid]
            socketio.emit("call_peer_left", {"id": sid}, room=f"call_{classroom_id}")
            call = active_calls.get(classroom_id)
            if call and call.get("teacher") == sid:
                socketio.start_background_task(end_call_after_reconnect_window, classroom_id, sid)


def end_call_after_reconnect_window(classroom_id, disconnected_sid):
    socketio.sleep(20)
    call = active_calls.get(classroom_id)
    if not call or call.get("teacher") != disconnected_sid:
        return
    active_calls.pop(classroom_id, None)
    call_members.pop(classroom_id, None)
    socketio.emit("call_ended", {}, room=f"call_{classroom_id}")
