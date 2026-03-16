import { supabase } from "@/lib/supabase";

export async function listDevices() {
  return supabase.from("devices").select("*").order("created_at", { ascending: false });
}

export async function getDevice(id: string) {
  return supabase.from("devices").select("*").eq("id", id).single();
}

export async function createDevice(payload: {
  organization_id: string;
  name: string;
  serial_number?: string;
  device_type?: string;
  notes?: string;
}) {
  return supabase.from("devices").insert({
    organization_id: payload.organization_id,
    name: payload.name,
    serial_number: payload.serial_number || null,
    device_type: payload.device_type || "hologram_fan",
    notes: payload.notes || null
  }).select().single();
}
