"use client";
import * as React from "react";
import { Download, Trash2, Upload } from "lucide-react";
import { Props } from "../../types/CsvUpload";

function formatBytes(bytes: number) {
  const units = ["B", "KB", "MB", "GB"];
  let v = bytes;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i++;
  }
  return `${v.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

export function CsvUpload({ file, onFile }: Props) {
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  const onPick = React.useCallback(() => {
    inputRef.current?.click();
  }, []);

  const onChange = React.useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files?.[0] ?? null;
      if (!f) return;

      const isCsv =
        f.type === "text/csv" || f.name.toLowerCase().endsWith(".csv");

      if (!isCsv) {
        onFile(null);
        e.target.value = "";
        alert("Only .csv files allowed.");
        return;
      }

      onFile(f);
    },
    [onFile]
  );

  const onRemove = React.useCallback(() => {
    onFile(null);
    if (inputRef.current) inputRef.current.value = "";
  }, [onFile]);

  const onDownload = React.useCallback(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    a.click();
    URL.revokeObjectURL(url);
  }, [file]);

  return (
    <div className="rounded-xl border bg-background p-4 space-y-3">
      <div className="text-sm font-semibold">CSV Upload</div>

      <input
        ref={inputRef}
        type="file"
        accept=".csv,text/csv"
        className="hidden"
        onChange={onChange}
      />

      {!file ? (
        <button
          type="button"
          onClick={onPick}
          className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-semibold hover:bg-accent transition"
        >
          <Upload size={16} /> Upload .csv
        </button>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm">
            <div className="font-semibold">{file.name}</div>
            <div className="text-xs text-muted-foreground">
              {formatBytes(file.size)}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onDownload}
              className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-semibold hover:bg-accent transition"
            >
              <Download size={16} /> Download
            </button>

            <button
              type="button"
              onClick={onRemove}
              className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-semibold hover:bg-accent transition"
            >
              <Trash2 size={16} /> Remove
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
