import { db, STORES } from "./index";

/** The whole progress as one JSON file. */
export async function exportAll(): Promise<string> {
  const d = await db();
  const data: Record<string, unknown[]> = {};
  for (const s of STORES) data[s] = await d.getAll(s);
  return JSON.stringify({ app: "python-from-zero", version: 2, at: new Date().toISOString(), data }, null, 1);
}

/** Replace the progress with the one from a file. Nothing is touched unless the file is good. */
export async function importAll(text: string) {
  const file = JSON.parse(text) as { app?: string; data?: Record<string, unknown[]> };
  if (file.app !== "python-from-zero" || !file.data) throw new Error("Это не файл прогресса этого курса");
  for (const s of STORES) if (file.data[s] !== undefined && !Array.isArray(file.data[s])) throw new Error(`Раздел ${s} повреждён`);
  const d = await db();
  const tx = d.transaction(STORES, "readwrite");
  for (const s of STORES) {
    const store = tx.objectStore(s);
    await store.clear();
    for (const row of file.data[s] ?? []) await store.put(row as never);
  }
  await tx.done;
}

export function download(name: string, text: string, type = "application/json") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
