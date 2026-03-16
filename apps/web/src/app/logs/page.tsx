'use client';

import { useEffect, useState } from "react";
import { listLogs } from "@/lib/queries/logs";

export default function LogsPage() {
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    listLogs().then((result) => {
      if (!result.error) setLogs(result.data || []);
    });
  }, []);

  return (
    <div className="panel">
      <h1 className="text-2xl font-semibold">Logs</h1>
      <div className="mt-4 space-y-3">
        {logs.map((log) => (
          <div key={log.id} className="rounded-xl border border-slate-800 bg-slate-950/40 p-3">
            <p className="text-sm font-medium">{log.action_type}</p>
            <p className="mt-1 text-xs text-slate-400">{log.entity_type}</p>
            <p className="mt-1 text-xs text-slate-500">{log.created_at}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
