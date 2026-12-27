const callPage = document.getElementById("callPage");
const classroomId = Number(callPage.dataset.classroomId);
const role = callPage.dataset.role;
const socket = io();
const iceServers = [{ urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302", "stun:stun2.l.google.com:19302"] }];
if (callPage.dataset.turnUrl) {
    iceServers.push({
        urls: callPage.dataset.turnUrl,
        username: callPage.dataset.turnUsername,
        credential: callPage.dataset.turnPassword
    });
}
const localVideo = document.getElementById("localVideo");
const localTile = document.getElementById("localTile");
const remoteVideos = document.getElementById("remoteVideos");
const participantList = document.getElementById("participantList");
const participantCount = document.getElementById("participantCount");
const participantBadge = document.getElementById("participantBadge");
const statusText = document.getElementById("callStatus");
const callLiveLabel = document.getElementById("callLiveLabel");
const notice = document.getElementById("callNotice");
const peers = new Map();
const names = new Map();
const pendingCandidates = new Map();
const disconnectTimers = new Map();
let localStream;
let screenStream;
let cameraTrack;
let microphoneTrack;
let isLeaving = false;
let mediaPromise;
let joinedSocketId;

function updateParticipants() {
    participantList.replaceChildren();
    const createParticipant = (name, status, speaking = false) => {
        const row = document.createElement("div");
        row.className = `participant-row${speaking ? " is-speaking" : ""}`;
        const avatar = document.createElement("span");
        avatar.className = "participant-avatar";
        avatar.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0z"/></svg>';
        const identity = document.createElement("span");
        identity.className = "participant-identity";
        const nameLabel = document.createElement("span");
        nameLabel.className = "participant-name";
        nameLabel.textContent = name;
        const statusLabel = document.createElement("span");
        statusLabel.className = "participant-status";
        statusLabel.textContent = status;
        identity.append(nameLabel, statusLabel);
        const mic = document.createElement("span");
        mic.className = `participant-mic${speaking ? " is-live" : ""}`;
        mic.setAttribute("aria-hidden", "true");
        mic.innerHTML = '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3m-4 0h8"/></svg>';
        row.append(avatar, identity, mic);
        return row;
    };
    const name = document.querySelector(".local-tile .tile-name").textContent;
    const self = createParticipant(name, role === "teacher" ? "Говорить" : "Ви", role === "teacher");
    self.id = "localParticipant";
    participantList.append(self);
    for (const name of names.values()) participantList.append(createParticipant(name, "Учасник"));
    const count = names.size + 1;
    participantCount.textContent = participantBadge.textContent = String(count);
    document.getElementById("participantLabel").textContent = count === 1 ? "учасник" : "учасники";
}

updateParticipants();

function createPeer(peerId, name) {
    if (peers.has(peerId)) return peers.get(peerId);
    const connection = new RTCPeerConnection({ iceServers, iceCandidatePoolSize: 10 });
    peers.set(peerId, connection);
    names.set(peerId, name || "Учасник");
    updateParticipants();
    for (const track of localStream.getTracks()) connection.addTrack(track, localStream);
    if (!localStream.getVideoTracks().length) connection.addTransceiver("video", { direction: "sendrecv" });
    if (!localStream.getAudioTracks().length) connection.addTransceiver("audio", { direction: "sendrecv" });
    connection.onicecandidate = event => {
        if (event.candidate) socket.emit("call_signal", { classroom_id: classroomId, target: peerId, candidate: event.candidate });
    };
    connection.ontrack = event => {
        let tile = document.getElementById(`peer-${peerId}`);
        if (!tile) {
            tile = document.createElement("article");
            tile.className = "video-tile";
            tile.id = `peer-${peerId}`;
            const video = document.createElement("video");
            video.autoplay = true;
            video.playsInline = true;
            const placeholder = document.createElement("div");
            placeholder.className = "video-placeholder";
            placeholder.setAttribute("aria-hidden", "true");
            placeholder.innerHTML = '<svg viewBox="0 0 48 48"><circle cx="24" cy="15" r="9"/><path d="M7 42c0-9.4 7.6-15 17-15s17 5.6 17 15"/></svg>';
            const label = document.createElement("span");
            label.className = "tile-name";
            label.textContent = names.get(peerId) || "Учасник";
            const mic = document.createElement("span");
            mic.className = "tile-mic";
            mic.setAttribute("aria-hidden", "true");
            mic.innerHTML = '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3m-4 0h8"/></svg>';
            tile.append(video, placeholder, label, mic);
            remoteVideos.append(tile);
        }
        const video = tile.querySelector("video");
        const stream = event.streams[0] || video.srcObject || new MediaStream();
        if (!event.streams[0] && !stream.getTracks().includes(event.track)) stream.addTrack(event.track);
        video.srcObject = stream;
        const updateVideoState = () => tile.classList.toggle("has-video", stream.getVideoTracks().some(track => track.readyState === "live" && !track.muted));
        event.track.onunmute = updateVideoState;
        event.track.onmute = updateVideoState;
        event.track.onended = updateVideoState;
        updateVideoState();
        video.play().catch(() => {});
    };
    connection.onconnectionstatechange = () => {
        if (connection.connectionState === "disconnected") {
            clearTimeout(disconnectTimers.get(peerId));
            disconnectTimers.set(peerId, setTimeout(() => {
                if (connection.connectionState === "disconnected") removePeer(peerId);
            }, 12000));
        } else if (["failed", "closed"].includes(connection.connectionState)) {
            removePeer(peerId);
        } else if (connection.connectionState === "connected") {
            clearTimeout(disconnectTimers.get(peerId));
            disconnectTimers.delete(peerId);
        }
    };
    return connection;
}

async function sendOffer(peerId, name) {
    const connection = createPeer(peerId, name);
    const offer = await connection.createOffer();
    await connection.setLocalDescription(offer);
    socket.emit("call_signal", { classroom_id: classroomId, target: peerId, description: connection.localDescription });
}

function removePeer(peerId) {
    const connection = peers.get(peerId);
    if (connection) connection.close();
    peers.delete(peerId);
    names.delete(peerId);
    pendingCandidates.delete(peerId);
    clearTimeout(disconnectTimers.get(peerId));
    disconnectTimers.delete(peerId);
    document.getElementById(`peer-${peerId}`)?.remove();
    updateParticipants();
}

async function startMedia() {
    if (!localStream || !localStream.getTracks().some(track => track.readyState === "live")) {
        if (!mediaPromise) {
            mediaPromise = (async () => {
                try {
                    return await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
                } catch {
                    notice.textContent = "Немає доступу до камери або мікрофона. Дозвольте доступ у браузері та оновіть сторінку.";
                    try {
                        const videoOnly = await navigator.mediaDevices.getUserMedia({ audio: false, video: true });
                        notice.textContent = "Мікрофон недоступний. Ви можете продовжити з камерою.";
                        return videoOnly;
                    } catch {
                        try {
                            const audioOnly = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
                            notice.textContent = "Камера недоступна. Ви можете продовжити з мікрофоном.";
                            return audioOnly;
                        } catch {
                            notice.textContent = "Немає доступу до камери та мікрофона. Дозвольте доступ у браузері та оновіть сторінку.";
                            return new MediaStream();
                        }
                    }
                }
            })();
        }
        localStream = await mediaPromise;
        mediaPromise = null;
        cameraTrack = localStream.getVideoTracks()[0];
        microphoneTrack = localStream.getAudioTracks()[0];
        localVideo.srcObject = localStream;
        localTile.classList.toggle("has-video", Boolean(cameraTrack?.enabled));
    }
    if (!socket.connected || joinedSocketId === socket.id) return;
    joinedSocketId = socket.id;
    socket.emit(role === "teacher" ? "call_start" : "call_join", { classroom_id: classroomId });
}

socket.on("connect", startMedia);
socket.on("disconnect", () => {
    joinedSocketId = null;
    for (const peerId of peers.keys()) {
        const connection = peers.get(peerId);
        if (connection) connection.close();
        clearTimeout(disconnectTimers.get(peerId));
    }
    peers.clear();
    names.clear();
    pendingCandidates.clear();
    disconnectTimers.clear();
    remoteVideos.replaceChildren();
    updateParticipants();
    statusText.textContent = "З’єднання втрачено. Повторне підключення…";
    callLiveLabel.textContent = "Перепідключення";
});
socket.on("call_joined", async data => {
    statusText.textContent = "Ви під’єдналися до дзвінка";
    callLiveLabel.textContent = "Триває";
    for (const peer of data.peers || []) names.set(peer.id, peer.name);
    updateParticipants();
    for (const peer of data.peers || []) await sendOffer(peer.id, peer.name);
});
socket.on("call_peer_joined", data => {
    names.set(data.id, data.name);
    updateParticipants();
});
socket.on("call_signal", async data => {
    const connection = createPeer(data.sender, names.get(data.sender));
    try {
        if (data.description) {
            await connection.setRemoteDescription(data.description);
            for (const candidate of pendingCandidates.get(data.sender) || []) await connection.addIceCandidate(candidate);
            pendingCandidates.delete(data.sender);
            if (data.description.type === "offer") {
                const answer = await connection.createAnswer();
                await connection.setLocalDescription(answer);
                socket.emit("call_signal", { classroom_id: classroomId, target: data.sender, description: connection.localDescription });
            }
        }
        if (data.candidate) {
            if (connection.remoteDescription) await connection.addIceCandidate(data.candidate);
            else pendingCandidates.set(data.sender, [...(pendingCandidates.get(data.sender) || []), data.candidate]);
        }
    } catch {
        notice.textContent = "Не вдалося встановити з’єднання з одним з учасників.";
    }
});
socket.on("call_peer_left", data => removePeer(data.id));
socket.on("call_error", data => {
    statusText.textContent = "Дзвінок недоступний";
    callLiveLabel.textContent = "Недоступний";
    notice.textContent = data.message;
});
socket.on("call_ended", () => {
    statusText.textContent = "Учитель завершив дзвінок";
    callLiveLabel.textContent = "Завершено";
    notice.textContent = "Дзвінок завершено. Цю сторінку можна закрити.";
    document.querySelectorAll(".call-control").forEach(button => button.disabled = true);
});

document.getElementById("micButton").addEventListener("click", event => {
    if (!microphoneTrack) return;
    microphoneTrack.enabled = !microphoneTrack.enabled;
    const label = document.documentElement.lang === "en"
        ? microphoneTrack.enabled ? "Turn microphone off" : "Turn microphone on"
        : microphoneTrack.enabled ? "Вимкнути мікрофон" : "Увімкнути мікрофон";
    event.currentTarget.setAttribute("aria-label", label);
    event.currentTarget.title = label;
    event.currentTarget.classList.toggle("is-off", !microphoneTrack.enabled);
    localTile.querySelector(".tile-mic").classList.toggle("is-live", microphoneTrack.enabled);
    document.querySelector("#localParticipant .participant-mic")?.classList.toggle("is-live", microphoneTrack.enabled);
});

document.getElementById("cameraButton").addEventListener("click", event => {
    if (!cameraTrack) return;
    cameraTrack.enabled = !cameraTrack.enabled;
    const label = document.documentElement.lang === "en"
        ? cameraTrack.enabled ? "Turn camera off" : "Turn camera on"
        : cameraTrack.enabled ? "Вимкнути камеру" : "Увімкнути камеру";
    event.currentTarget.setAttribute("aria-label", label);
    event.currentTarget.title = label;
    event.currentTarget.classList.toggle("is-off", !cameraTrack.enabled);
    localTile.classList.toggle("has-video", cameraTrack.enabled);
});

document.getElementById("screenButton").addEventListener("click", async event => {
    try {
        if (!screenStream) {
            screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
            const screenTrack = screenStream.getVideoTracks()[0];
            for (const connection of peers.values()) {
                const sender = connection.getTransceivers().find(item => item.receiver.track.kind === "video")?.sender;
                if (sender) await sender.replaceTrack(screenTrack);
                else connection.addTrack(screenTrack, screenStream);
            }
            localVideo.srcObject = screenStream;
            screenTrack.onended = () => {
                if (screenStream) document.getElementById("screenButton").click();
            };
            const label = document.documentElement.lang === "en" ? "Stop sharing" : "Зупинити показ";
            event.currentTarget.setAttribute("aria-label", label);
            event.currentTarget.title = label;
            event.currentTarget.classList.add("is-off");
        } else {
            const screenTrack = screenStream.getVideoTracks()[0];
            screenTrack.onended = null;
            screenStream.getTracks().forEach(track => track.stop());
            for (const connection of peers.values()) {
                const sender = connection.getTransceivers().find(item => item.receiver.track.kind === "video")?.sender;
                if (sender) await sender.replaceTrack(cameraTrack || null);
            }
            screenStream = null;
            localVideo.srcObject = localStream;
            const label = document.documentElement.lang === "en" ? "Share screen" : "Показати екран";
            event.currentTarget.setAttribute("aria-label", label);
            event.currentTarget.title = label;
            event.currentTarget.classList.remove("is-off");
        }
    } catch {
        notice.textContent = "Не вдалося розпочати показ екрана.";
    }
});

document.getElementById("leaveButton").addEventListener("click", () => {
    isLeaving = true;
    socket.emit("call_leave", { classroom_id: classroomId });
    socket.disconnect();
    localStream?.getTracks().forEach(track => track.stop());
    screenStream?.getTracks().forEach(track => track.stop());
    window.location.href = role === "teacher" ? `/classrooms/${classroomId}` : "/student/my-classroom";
});

window.addEventListener("beforeunload", () => {
    if (!isLeaving && socket.connected) socket.emit("call_leave", { classroom_id: classroomId });
});
