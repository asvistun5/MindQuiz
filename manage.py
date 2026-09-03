import project, os


if __name__ == '__main__':
    project.socketio.start_background_task(project.background_cache_cleanup, project.project)
    project.socketio.run(
        project.project,
        host=str(os.environ.get("HOST", "0.0.0.0")), 
        port=int(os.environ.get("PORT", 5000)), 
        debug=bool(os.environ.get("DEBUG", False))
    )