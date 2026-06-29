import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { mainTaskSkipPenalty } from "@/lib/framework";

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

  const penalty = mission.difficulty ? mainTaskSkipPenalty(mission.difficulty) : 0;

  const { error: updateError } = await supabase
    .from("missions")
    .update({ status: "skipped" })
    .eq("id", id);

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 500 });
  }

  await supabase.from("exp_log").insert({
    profile_id: PROFILE_ID,
    amount: penalty,
    source_type: "skip_penalty",
    source_label: `Skipped: ${mission.title}`,
  });

  const { data: evo } = await supabase
    .from("evolution")
    .select("total_exp")
    .eq("profile_id", PROFILE_ID)
    .single();

  const newTotal = Math.max(0, (evo?.total_exp ?? 0) + penalty);

  await supabase
    .from("evolution")
    .update({ total_exp: newTotal, updated_at: new Date().toISOString() })
    .eq("profile_id", PROFILE_ID);

  return NextResponse.json({ ok: true, newTotal });
}
