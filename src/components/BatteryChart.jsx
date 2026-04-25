import { Line, LineChart, Tooltip, XAxis, YAxis } from "recharts";

const data = [
    { time: "10:00", battery: 95 },
    { time: "10:05", battery: 92 },
    { time: "10:10", battery: 89 },
    { time: "10:15", battery: 87 },
    ];

    function BatteryChart() {
    return (
        <div className="chart-container">
        <h2>Battery Usage</h2>
        <LineChart width={500} height={250} data={data}>
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="battery" stroke="#8884d8" />
        </LineChart>
        </div>
    );
}

export default BatteryChart;