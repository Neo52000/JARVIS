'use client';

import { useState } from "react";
import { createDevice } from "@/lib/queries/devices";
import { writeAuditLog } from "@/lib/queries/logs";

const DEFAULT_ORG_ID = "11111111-1111-1111-1111-111111111111";

export default function NewDevicePage() {
  const [form, setForm] = useState({ name: "", serial_number: "", device_type: "hologram_fan", notes: "" });
  const [status, setStatus] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = await createDevice({ organization_id: DEFAULT_ORG_ID, ...form });
    if (result.error) {
      setStatus(result.error.message);
      return;
    }
    await writeAuditLog({
      organization_id: DEFAULT_ORG_ID,
      action_type: "device.created",
      entity_type: "device",
      entity_id: result.data.id,
      details_json: { name: form.name }
    });
    setStatus("Device créé");
  }

  return (
    <div className="panel max-w-2xl">
      <h1 className="text-2xl font-semibold">Nouveau device</h1>
      <form onSubmit={onSubmit} className="mt-6 grid gap-4">
        <input className="input" placeholder="Nom du device" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="input" placeholder="Numéro de série" value={form.serial_number} onChange={(e) => setForm({ ...form, serial_number: e.target.value })} />
        <textarea className="input min-h-28" placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}></textarea>
        <button className="btn" type="submit">Créer</button>
        <p className="text-sm text-slate-400">{status}</p>
      </form>
    </div>
  );
}
