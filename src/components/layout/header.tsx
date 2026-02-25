"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useApiKey } from "@/hooks/use-api-key";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Lookup" },
  { href: "/batch", label: "Batch" },
  { href: "/history", label: "History" },
];

function maskKey(key: string): string {
  if (key.length <= 8) return "***";
  return key.slice(0, 4) + "..." + key.slice(-4);
}

export function Header() {
  const pathname = usePathname();
  const { apiKey, setApiKey, clearApiKey } = useApiKey();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  function handleSave() {
    if (draft.trim()) {
      setApiKey(draft.trim());
      setDraft("");
      setEditing(false);
    }
  }

  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex h-14 max-w-4xl items-center gap-4 px-4">
        <Link href="/" className="shrink-0 font-semibold text-lg">
          Exa Enrichment
        </Link>
        <nav className="flex gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent",
                pathname === item.href
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {apiKey && !editing ? (
            <>
              <code className="text-xs text-muted-foreground">
                {maskKey(apiKey)}
              </code>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setDraft(apiKey);
                  setEditing(true);
                }}
                className="text-xs"
              >
                Change
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearApiKey}
                className="text-xs text-muted-foreground hover:text-destructive"
              >
                Clear
              </Button>
            </>
          ) : (
            <>
              <Input
                placeholder="Exa API Key"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSave()}
                type="password"
                className="h-8 w-48 text-xs"
              />
              <Button size="sm" onClick={handleSave} disabled={!draft.trim()}>
                Save
              </Button>
              {editing && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setDraft("");
                    setEditing(false);
                  }}
                >
                  Cancel
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
}
