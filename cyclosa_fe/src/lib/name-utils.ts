/** Avatar initials remain safe when an API record has no usable name. */
export function getNameInitials(name?: string | null): string {
  if (typeof name !== "string") return "?";

  return name.trim().split(/\s+/).filter(Boolean).slice(-2)
    .map((part) => part[0]).join("").toUpperCase() || "?";
}
