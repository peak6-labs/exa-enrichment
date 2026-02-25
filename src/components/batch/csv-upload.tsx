"use client";

import { useState, useCallback } from "react";
import type { EnrichmentInput } from "@/types/enrichment";
import { parseCSV } from "@/lib/csv";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface CSVUploadProps {
  onParsed: (people: EnrichmentInput[]) => void;
  disabled?: boolean;
}

export function CSVUpload({ onParsed, disabled }: CSVUploadProps) {
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFile = useCallback(
    (file: File) => {
      setError(null);
      setFileName(file.name);

      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const text = e.target?.result as string;
          const people = parseCSV(text);
          if (people.length === 0) {
            setError("No valid rows found in CSV");
            return;
          }
          if (people.length > 100) {
            setError("Maximum 100 people per batch");
            return;
          }
          onParsed(people);
        } catch (err) {
          setError(
            err instanceof Error ? err.message : "Failed to parse CSV"
          );
        }
      };
      reader.readAsText(file);
    },
    [onParsed]
  );

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  function handleFileInput(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload CSV</CardTitle>
      </CardHeader>
      <CardContent>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors ${
            dragOver
              ? "border-primary bg-primary/5"
              : "border-muted-foreground/25"
          } ${disabled ? "pointer-events-none opacity-50" : ""}`}
        >
          <p className="mb-2 text-sm text-muted-foreground">
            Drag and drop a CSV file, or click to browse
          </p>
          <p className="mb-4 text-xs text-muted-foreground">
            Required column: <code>name</code>. Optional: <code>company</code>,{" "}
            <code>linkedin_url</code>
          </p>
          <Button variant="outline" asChild disabled={disabled}>
            <label className="cursor-pointer">
              Choose File
              <input
                type="file"
                accept=".csv"
                onChange={handleFileInput}
                className="hidden"
              />
            </label>
          </Button>
          {fileName && (
            <p className="mt-2 text-sm text-muted-foreground">{fileName}</p>
          )}
        </div>
        {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
      </CardContent>
    </Card>
  );
}
