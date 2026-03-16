import { supabase } from "@/lib/supabase";

export async function listLogs() {
  return supabase.from("audit_logs").select("*").order("created_at", { ascending: false });
}

export async function writeAuditLog(payload: {
  organization_id: string;
  action_type: string;
  entity_type: string;
  entity_id?: string | null;
  details_json?: Record<string, unknown>;
}) {
  return supabase.from("audit_logs").insert({
    organization_id: payload.organization_id,
    action_type: payload.action_type,
    entity_type: payload.entity_type,
    entity_id: payload.entity_id || null,
    details_json: payload.details_json || {}
  });
}
