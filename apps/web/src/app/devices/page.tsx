'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { listDevices } from "@/lib/queries/devices";

export default function DevicesPage() {
  const [devices, setDevices] = useState<any[]>([]);
  const [status, setStatus] = useState("Chargement...");

  useEffect(() => {
    listDevices().then((result) => {
      if (result.error) {
        setStatus(`Erreur: ${result.error.message}`);
        return;
      }
      setDevices(result.data || []);
      setStatus("");
    });
  }, []);

  return (
    <div className="space-y-4">
      <div className="panel flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Devices</h1>
          <p className="mt-2 text-sm text-slate-400">Liste réelle depuis Supabase</p>
        </div>
        <Link className="btn" href="/devices/new">Créer un device</Link>
      </div>
      <div className="panel">
        {status ? (
          <p className="text-sm text-slate-400">{status}</p>
        ) : (
          <ul className="space-y-2">
            {devices.map((device) => (
              <li key={device.id}>
                <Link href={`/devices/${device.id}`} className="hover:text-cyan-300">
                  {device.name} — {device.status}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
