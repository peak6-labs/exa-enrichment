"use client";

import type { EnrichmentInput, EnrichedPerson } from "@/types/enrichment";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface BatchResult {
  input: EnrichmentInput;
  result: EnrichedPerson | null;
  error: string | null;
}

interface BatchResultsTableProps {
  results: BatchResult[];
}

export function BatchResultsTable({ results }: BatchResultsTableProps) {
  const successCount = results.filter((r) => r.result).length;

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Results ({successCount}/{results.length} enriched)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {results.map((row, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">
                    {row.result?.name || row.input.name}
                  </TableCell>
                  <TableCell>
                    {row.result?.title || (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {row.result?.company || (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {row.result?.location || (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {row.result ? (
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        {row.result.confidence}
                      </Badge>
                    ) : (
                      <Badge variant="destructive">Failed</Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
