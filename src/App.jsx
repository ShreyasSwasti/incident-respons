
import { useState, useEffect } from "react";
import {
  Activity,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Ban,
  Network,
  X,
  TrendingUp,
  RefreshCw
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const initialLogs = [
  {
    id: 1,
    ip: "192.168.1.45",
    type: "DDoS",
    severity: "Critical",
    time: new Date().toLocaleTimeString()
  },
  {
    id: 2,
    ip: "10.0.0.23",
    type: "SQL Injection",
    severity: "High",
    time: new Date().toLocaleTimeString()
  },
  {
    id: 3,
    ip: "172.16.0.8",
    type: "Malware",
    severity: "Medium",
    time: new Date().toLocaleTimeString()
  }
];

function App() {
  const [traffic, setTraffic] = useState(120);
  const [history, setHistory] = useState([]);
  const [logs, setLogs] = useState(initialLogs);
  const [alert, setAlert] = useState(false);
  const [running, setRunning] = useState(true);

  const status =
    traffic > 300
      ? "Critical"
      : traffic >= 200
      ? "Warning"
      : "Safe";

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      const newTraffic = Math.floor(Math.random() * 260) + 80;

      setTraffic(newTraffic);

      setHistory(prev => [
        ...prev.slice(-19),
        {
          time: new Date().toLocaleTimeString(),
          requests: newTraffic
        }
      ]);

      if (newTraffic > 300) {
        setAlert(true);

        setLogs(prev => [
          {
            id: Date.now(),
            ip: `192.168.1.${Math.floor(Math.random() * 255)}`,
            type: "DDoS Attack",
            severity: "Critical",
            time: new Date().toLocaleTimeString()
          },
          ...prev
        ].slice(0, 10));
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [running]);

  const statusColor = {
    Safe: "text-green-400",
    Warning: "text-yellow-400",
    Critical: "text-red-400"
  };

  const statusBg = {
    Safe: "bg-green-500/10 border-green-500/30",
    Warning: "bg-yellow-500/10 border-yellow-500/30",
    Critical: "bg-red-500/10 border-red-500/30"
  };

  return (
    <div className="min-h-screen bg-[#080d19] text-white p-4 md:p-8">

      {/* Header */}
      <header className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-3 rounded-xl">
            <ShieldCheck size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">
              Incident Response Dashboard
            </h1>
            <p className="text-gray-400 text-sm">
              Real-time Network Security Monitoring
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 text-sm text-green-400">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            {running ? "Monitoring Active" : "Monitoring Paused"}
          </span>

          <button
            onClick={() => setRunning(!running)}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <RefreshCw size={16} />
            {running ? "Pause" : "Resume"}
          </button>
        </div>
      </header>

      {/* Status Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

        <StatCard
          title="Requests Per Second"
          value={traffic}
          icon={<Activity />}
          color="text-blue-400"
        />

        <StatCard
          title="Security Status"
          value={status}
          icon={<ShieldCheck />}
          color={statusColor[status]}
        />

        <StatCard
          title="Blocked Requests"
          value={logs.length}
          icon={<Ban />}
          color="text-purple-400"
        />

        <StatCard
          title="Active Alerts"
          value={alert ? 1 : 0}
          icon={<AlertTriangle />}
          color="text-red-400"
        />
      </section>

      {/* Main Monitoring */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

        {/* Traffic Graph */}
        <div className="lg:col-span-2 bg-white/[0.04] border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="font-semibold text-lg">
                Network Traffic
              </h2>
              <p className="text-gray-400 text-sm">
                Live Requests Per Second
              </p>
            </div>
            <TrendingUp className="text-blue-400" />
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history}>
                <defs>
                  <linearGradient id="trafficGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" stroke="#253047" />

                <XAxis
                  dataKey="time"
                  stroke="#94a3b8"
                  tick={{ fontSize: 10 }}
                />

                <YAxis stroke="#94a3b8" />

                <Tooltip
                  contentStyle={{
                    background: "#111827",
                    border: "1px solid #374151",
                    borderRadius: "10px"
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="requests"
                  stroke="#3b82f6"
                  fill="url(#trafficGradient)"
                  strokeWidth={3}
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Security Status */}
        <div className={`border rounded-2xl p-6 ${statusBg[status]}`}>
          <h2 className="text-lg font-semibold mb-6">
            Threat Assessment
          </h2>

          <div className="flex flex-col items-center py-6">
            {status === "Safe" ? (
              <ShieldCheck size={65} className="text-green-400" />
            ) : status === "Warning" ? (
              <AlertTriangle size={65} className="text-yellow-400" />
            ) : (
              <ShieldAlert size={65} className="text-red-400" />
            )}

            <h3 className={`text-3xl font-bold mt-4 ${statusColor[status]}`}>
              {status}
            </h3>

            <p className="text-gray-400 mt-2 text-center">
              {status === "Safe"
                ? "Network traffic is normal."
                : status === "Warning"
                ? "Elevated traffic detected."
                : "Critical traffic spike detected!"}
            </p>
          </div>

          <div className="space-y-4 mt-4">
            <Threshold label="Safe" range="< 200 RPS" color="bg-green-500" />
            <Threshold label="Warning" range="200–300 RPS" color="bg-yellow-500" />
            <Threshold label="Critical" range="> 300 RPS" color="bg-red-500" />
          </div>
        </div>
      </section>

      {/* Blocked Requests */}
      <section className="bg-white/[0.04] border border-white/10 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Network className="text-blue-400" />
          <div>
            <h2 className="text-lg font-semibold">
              Blocked Request Logs
            </h2>
            <p className="text-gray-400 text-sm">
              Simulated security event records
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[600px]">
            <thead className="text-gray-400 border-b border-white/10">
              <tr>
                <th className="p-3">IP Address</th>
                <th className="p-3">Attack Type</th>
                <th className="p-3">Severity</th>
                <th className="p-3">Timestamp</th>
              </tr>
            </thead>

            <tbody>
              {logs.map(log => (
                <tr key={log.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="p-3 font-mono text-sm">{log.ip}</td>
                  <td className="p-3">{log.type}</td>
                  <td className="p-3">
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      log.severity === "Critical"
                        ? "bg-red-500/20 text-red-400"
                        : log.severity === "High"
                        ? "bg-orange-500/20 text-orange-400"
                        : "bg-yellow-500/20 text-yellow-400"
                    }`}>
                      {log.severity}
                    </span>
                  </td>
                  <td className="p-3 text-gray-400 text-sm">{log.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Alert Popup */}
      <AnimatePresence>
        {alert && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 bg-red-950 border border-red-500 rounded-xl p-5 shadow-2xl max-w-sm z-50"
          >
            <div className="flex justify-between items-start gap-4">
              <div className="flex gap-3">
                <AlertTriangle className="text-red-400 shrink-0" />
                <div>
                  <h3 className="font-bold text-red-400">
                    HIGH PRIORITY ALERT
                  </h3>
                  <p className="text-sm text-gray-300 mt-2">
                    Critical traffic spike detected! Current traffic: {traffic} RPS.
                  </p>
                </div>
              </div>

              <button onClick={() => setAlert(false)}>
                <X size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="text-center text-gray-500 text-sm mt-8">
        Incident Response Dashboard · Monitoring Simulation
      </footer>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-5 backdrop-blur-xl">
      <div className="flex justify-between items-center">
        <p className="text-gray-400 text-sm">{title}</p>
        <span className={color}>{icon}</span>
      </div>
      <h2 className={`text-3xl font-bold mt-4 ${color}`}>
        {value}
      </h2>
    </div>
  );
}

function Threshold({ label, range, color }) {
  return (
    <div className="flex justify-between items-center text-sm">
      <div className="flex items-center gap-2">
        <span className={`w-2 h-2 rounded-full ${color}`} />
        {label}
      </div>
      <span className="text-gray-400">{range}</span>
    </div>
  );
}

export default App;
