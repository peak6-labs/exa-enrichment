"use client";

import { useState } from "react";
import type { EnrichmentInput } from "@/types/enrichment";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface PersonFormProps {
  onSubmit: (input: EnrichmentInput) => void;
  loading?: boolean;
  disabled?: boolean;
}

export function PersonForm({ onSubmit, loading, disabled }: PersonFormProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit({
      name: name.trim(),
      company: company.trim() || undefined,
      linkedinUrl: linkedinUrl.trim() || undefined,
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Person Lookup</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name *</Label>
            <Input
              id="name"
              placeholder="John Smith"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="company">Company</Label>
            <Input
              id="company"
              placeholder="Acme Corp"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="linkedin">LinkedIn URL</Label>
            <Input
              id="linkedin"
              placeholder="https://linkedin.com/in/johnsmith"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
            />
          </div>
          <Button type="submit" disabled={disabled || loading || !name.trim()}>
            {loading ? "Searching..." : "Enrich Person"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
