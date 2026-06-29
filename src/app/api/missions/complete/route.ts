import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const PROFILE_ID = "00000000-0000-0000-0000-000000000001";

export async function POST(req: NextRequest) {
  const { id } = await req.json();
  const supabase = await createClient();

  const { data: mission, error: fetchError } = await supabase
    .from("missions")
    .select("*")
    .eq("id", id)
    .single();

  if (fetchError || !mission) {
    return NextResponse.json({ error: fetchError?.message ?? "Mission not found" }, { status: 404 });
  }

  // Mark mission completed
  const { error: updateError } = await supabase
    .from("missions")
    .update({ status: "completed", completed_at: new Date().toISOString() })
    .eq("id", id);

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 500 });
  }

  // Log EXP
  await supabase.from("exp_log").insert({
    profile_id: PROFILE_ID,
    amount: mission.exp_value,
    source_type: mission.mission_type,
    source_label: mission.title,
  });

  // Update evolution total
  const { data: evo } = await supabase
    .from("evolution")
    .select("total_exp")
    .eq("profile_id", PROFILE_ID)
    .single();

  const newTotal = (evo?.total_exp ?? 0) + mission.exp_value;

  await supabase
    .from("evolution")
    .update({ total_exp: newTotal, updated_at: new Date().toISOString() })
    .eq("profile_id", PROFILE_ID);

  return NextResponse.json({ ok: true, newTotal });
}
