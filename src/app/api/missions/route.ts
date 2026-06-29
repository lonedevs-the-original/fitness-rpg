import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const PROFILE_ID = "00000000-0000-0000-0000-000000000001";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const supabase = await createClient();

  const { error } = await supabase.from("missions").insert({
    profile_id: PROFILE_ID,
    title: body.title,
    mission_type: body.mission_type,
    difficulty: body.difficulty ?? null,
    exp_value: body.exp_value,
    status: "pending",
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
