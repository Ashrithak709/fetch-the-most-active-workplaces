
type Workplace = { id: number; name: string };
type Shift = { id: number; workplaceId: number };

const API_BASE =
  process.env.API_BASE || "https://frontend-exercise-api.clipboardhealth.com";

async function fetchJson<T>(path: string): Promise<T> {
  try {
    const url = `${API_BASE}${path}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText} @ ${url}`);
    return (await res.json()) as T;
  } catch (err: any) {
    const details = [
      err?.message,
      err?.cause?.code,
      err?.code,
      err?.errno,
    ]
      .filter(Boolean)
      .join(" | ");
    throw new Error(`Fetch failed for ${path}: ${details}`);
  }
}

async function main() {
  try {
    const [workplaces, shifts] = await Promise.all([
      fetchJson<Workplace[]>("/workplaces"),
      fetchJson<Shift[]>("/shifts"),
    ]);

    const counts = new Map<number, number>();
    for (const s of shifts) {
      counts.set(s.workplaceId, (counts.get(s.workplaceId) || 0) + 1);
    }

    const top3 = workplaces
      .map((w) => ({ name: w.name, shifts: counts.get(w.id) ?? 0 }))
      .sort((a, b) => b.shifts - a.shifts)
      .slice(0, 3);

    console.log(top3);
  } catch (e: any) {
    console.error(e?.message || String(e));
    process.exit(1);
  }
}

main();