export interface StatusDef {
  value: string;
  label: string;
  color: string;
  bg: string;
}

export const STATUS_OPTIONS: StatusDef[] = [
  { value: "none", label: "No Status", color: "transparent", bg: "transparent" },
  { value: "active", label: "Active", color: "#2D8A56", bg: "#2D8A5612" },
  { value: "review", label: "Review", color: "#FFB400", bg: "#FFB40015" },
  { value: "blocked", label: "Blocked", color: "#D43B2A", bg: "#D43B2A12" },
  { value: "done", label: "Done", color: "#878E88", bg: "#878E8812" },
];

export function getStatusDef(status: string): StatusDef {
  return STATUS_OPTIONS.find((s) => s.value === status) ?? STATUS_OPTIONS[0];
}
