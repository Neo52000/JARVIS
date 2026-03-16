'use client';

import { useEffect, useState } from "react";
import { getDevice } from "@/lib/queries/devices";

export default function DeviceDetailPage({ params }: { params: { id: string } }) {
  const [device, setDevice] = useState<any>(null);

  useEffect(() => {
    getDevice(params.id).then((result) => {
      if (!result.error) setDevice(result.data);
    });
  }, [params.id]);

  if (!device) return <div className="panel">Chargement...</div>;

  return (
    <div className="panel">
      <h1 className="text-2xl font-semibold">{device.name}</h1>
      <p className="mt-2 text-sm text-slate-400">Serial: {device.serial_number || "-"}</p>
      <p className="mt-2 text-sm text-slate-400">Statut: {device.status}</p>
      <p className="mt-2 text-sm text-slate-400">Version: {device.current_version || "-"}</p>
      <p className="mt-2 text-sm text-slate-400">Notes: {device.notes || "-"}</p>
    </div>
  );
}
