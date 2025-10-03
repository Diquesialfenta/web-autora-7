import type { WorkDTO, WorksListResponse } from "@shared/api";

export async function fetchWorks(): Promise<WorkDTO[]> {
  const res = await fetch("/api/works");
  if (!res.ok) throw new Error("Error al cargar obras");
  const data: WorksListResponse = await res.json();
  return data.items;
}

export async function fetchWorkBySlug(slug: string): Promise<WorkDTO | null> {
  const res = await fetch(`/api/works/${encodeURIComponent(slug)}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Error al cargar obra");
  const data = await res.json();
  return data.item as WorkDTO;
}
