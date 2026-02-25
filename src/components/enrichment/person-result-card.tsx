"use client";

import type { EnrichedPerson } from "@/types/enrichment";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface PersonResultCardProps {
  person: EnrichedPerson;
}

const confidenceColors = {
  high: "bg-green-100 text-green-800",
  medium: "bg-yellow-100 text-yellow-800",
  low: "bg-red-100 text-red-800",
};

export function PersonResultCard({ person }: PersonResultCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start gap-4">
          {person.photoUrl ? (
            <img
              src={person.photoUrl}
              alt={person.name}
              className="h-16 w-16 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-xl font-semibold text-muted-foreground">
              {person.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </div>
          )}
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <CardTitle className="text-xl">{person.name}</CardTitle>
              <Badge className={confidenceColors[person.confidence]} variant="secondary">
                {person.confidence}
              </Badge>
            </div>
            {person.title && (
              <p className="text-muted-foreground">
                {person.title}
                {person.company && ` at ${person.company}`}
              </p>
            )}
            {person.location && (
              <p className="text-sm text-muted-foreground">{person.location}</p>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {person.bio && (
          <div>
            <h4 className="mb-1 text-sm font-medium">Bio</h4>
            <p className="text-sm text-muted-foreground">{person.bio}</p>
          </div>
        )}

        {person.workHistory.length > 0 && (
          <>
            <Separator />
            <div>
              <h4 className="mb-2 text-sm font-medium">Work History</h4>
              <ul className="space-y-1">
                {person.workHistory.map((wh, i) => (
                  <li key={i} className="text-sm">
                    <span className="font-medium">{wh.title}</span>
                    <span className="text-muted-foreground">
                      {" "}
                      at {wh.company}
                    </span>
                    {wh.current && (
                      <Badge variant="outline" className="ml-2 text-xs">
                        Current
                      </Badge>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        {person.linkedinUrl && (
          <>
            <Separator />
            <a
              href={person.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:underline"
            >
              View LinkedIn Profile
            </a>
          </>
        )}
      </CardContent>
    </Card>
  );
}
