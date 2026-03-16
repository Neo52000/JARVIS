'use client';

import { useEffect, useState } from "react";

export default function MonitoringPage() {
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8001/ws");
    ws.onopen = () => ws.send("subscribe");
    ws.onmessage = (event) => {
      const parsed = JSON.parse(event.data);
      setEvents((prev) => [parsed, ...prev].slice(0, 20));
    };
    return () => ws.close();
  }, []);

  return (
    <div className="panel">
      <h1 className="text-2xl font-semibold">Monitoring temps réel</h1>
      <div className="mt-4 space-y-3">
        {events.map((item, index) => (
          <div key={index} className="rounded-xl border border-slate-800 bg-slate-950/40 p-3 text-sm">
            <p>device_id: {item.device_id || "-"}</p>
            <p>state: {item.state || "-"}</p>
            <p>version: {item.version || "-"}</p>
            <p>ts: {item.ts || "-"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
