import type { Status } from "@corporis/ui/components/StatusDot.astro";

/** The sample jobs every surface on the page shows (the panel's own six). */
export interface Job {
  status: Status;
  name: string;
  text: string;
  machine: string;
  age: string;
}

export const jobs: Job[] = [
  { status: "problem", name: "deploy edge", text: "Problem", machine: "edge", age: "2m" },
  { status: "attention", name: "Codex · refactor", text: "Approval needed", machine: "gpu-box", age: "1m" },
  { status: "running", name: "Claude Code", text: "Running", machine: "studio", age: "now" },
  { status: "monitor", name: "build log", text: "Monitor", machine: "ci", age: "4m" },
  { status: "idle", name: "Local watcher", text: "Ready / idle", machine: "ci", age: "12m" },
  { status: "success", name: "cargo build Nervi", text: "Turn complete", machine: "studio", age: "6m" },
];
