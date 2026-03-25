export function jsonToCsvRow(obj: Record<string, unknown>) {
  const headers = Object.keys(obj);
  const escape = (v: unknown) => {
    const s = String(v ?? "");
    const safe = s.replace(/"/g, '""');
    return /[",\n]/.test(safe) ? `"${safe}"` : safe;
  };

  const values = headers.map((h) => escape(obj[h]));
  return `${headers.join(",")}\n${values.join(",")}`;
}

export function downloadCsv(filename: string, csv: string) {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();

  URL.revokeObjectURL(url);
}
