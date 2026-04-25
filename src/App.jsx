import BatteryChart from "./components/BatteryChart";
import LogsPanel from "./components/LogsPanel";
import Navbar from "./components/Navbar";
import StatusCard from "./components/StatusCard";

function App() {
  return (
    <div>
      <Navbar />

      <div className="dashboard">
        <div className="cards">
          <StatusCard title="Battery" value="87%" />
          <StatusCard title="Temperature" value="42°C" />
          <StatusCard title="Speed" value="1.8 m/s" />
          <StatusCard title="Connection" value="Online" />
        </div>

        <BatteryChart />
        <LogsPanel />
      </div>
    </div>
  );
}

export default App;