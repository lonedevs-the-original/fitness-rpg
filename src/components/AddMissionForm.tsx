"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MAIN_TASK_EXP, SIDE_QUEST_EXP, WEEKLY_MONTHLY_EXP } from "@/lib/framework";

const MISSION_TYPES = [
  { value: "main_task", label: "Main Task" },
  { value: "side_quest", label: "Side Quest" },
  { value: "weekly", label: "Weekly Mission" },
  { value: "monthly", label: "Monthly Mission" },
];

function expOptionsFor(type: string): { value: string; label: string; exp: number }[] {
  if (type === "main_task") {
    return Object.entries(MAIN_TASK_EXP).map(([k, v]) => ({
      value: k,
      label: `${k.replace("_", " ")} (+${v})`,
      exp: v,
    }));
  }
  if (type === "side_quest") {
    return Object.entries(SIDE_QUEST_EXP).map(([k, v]) => ({
      value: k,
      label: `${k.replace("_", " ")} (+${v})`,
      exp: v,
    }));
  }
  return Object.entries(WEEKLY_MONTHLY_EXP).map(([k, v]) => ({
    value: k,
    label: `${k.replace(/_/g, " ")} (+${v})`,
    exp: v,
  }));
}

export function AddMissionForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [missionType, setMissionType] = useState("main_task");
  const [difficulty, setDifficulty] = useState(expOptionsFor("main_task")[0].value);
  const [submitting, setSubmitting] = useState(false);

  const options = expOptionsFor(missionType);
  const selectedExp = options.find((o) => o.value === difficulty)?.exp ?? options[0].exp;

  function handleTypeChange(type: string) {
    setMissionType(type);
    setDifficulty(expOptionsFor(type)[0].value);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true);
    try {
      await fetch("/api/missions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          mission_type: missionType,
          difficulty: missionType === "main_task" ? difficulty : null,
          exp_value: selectedExp,
        }),
      });
      setTitle("");
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-2 items-end">
      <div className="flex-1 min-w-[180px]">
        <label className="text-[10px] uppercase font-mono-stat text-[var(--text-dim)] block mb-1">
          Mission
        </label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. 10k easy run"
          className="w-full bg-transparent border border-[var(--border)] rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[var(--ember)]"
        />
      </div>
      <div>
        <label className="text-[10px] uppercase font-mono-stat text-[var(--text-dim)] block mb-1">
          Type
        </label>
        <select
          value={missionType}
          onChange={(e) => handleTypeChange(e.target.value)}
          className="bg-[var(--bg-panel)] border border-[var(--border)] rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[var(--ember)]"
        >
          {MISSION_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-[10px] uppercase font-mono-stat text-[var(--text-dim)] block mb-1">
          Difficulty / value
        </label>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="bg-[var(--bg-panel)] border border-[var(--border)] rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[var(--ember)]"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        disabled={submitting || !title.trim()}
        className="text-xs font-mono-stat px-4 py-2 rounded-sm border border-[var(--ember)] text-[var(--ember)] hover:bg-[rgba(201,98,46,0.1)] disabled:opacity-40 transition-colors"
      >
        Add
      </button>
    </form>
  );
}
