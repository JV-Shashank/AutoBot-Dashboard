function LogsPanel() {
    const logs = [
        "Motor started",
        "Obstacle detected",
        "Battery low warning",
        "Destination reached",
    ];

    return (
        <div className="logs-panel">
        <h2>System Logs</h2>
        <ul>
            {logs.map((log, index) => (
            <li key={index}>{log}</li>
            ))}
        </ul>
        </div>
    );
}

export default LogsPanel;