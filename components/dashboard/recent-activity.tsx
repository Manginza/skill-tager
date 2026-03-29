"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, FileText } from "lucide-react"
import type { SkillLog } from "@/lib/types"
import { format } from "date-fns"

interface RecentActivityProps {
  logs: SkillLog[]
}

export function RecentActivity({ logs }: RecentActivityProps) {
  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes} min`
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{"Today's Activity"}</CardTitle>
      </CardHeader>
      <CardContent>
        {logs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Clock className="mb-4 h-12 w-12 text-muted-foreground/50" />
            <p className="mb-1 text-sm text-muted-foreground">
              No practice logged today
            </p>
            <p className="text-xs text-muted-foreground">
              Start logging to track your progress
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {logs.map((log) => (
              <div
                key={log.id}
                className="flex items-start gap-3 rounded-lg border p-3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">
                      {log.skill?.name || "Unknown Skill"}
                    </p>
                    <span className="text-sm font-semibold text-primary">
                      {formatDuration(log.duration_minutes)}
                    </span>
                  </div>
                  {log.notes && (
                    <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                      <FileText className="h-3 w-3" />
                      {log.notes}
                    </div>
                  )}
                  <p className="mt-1 text-xs text-muted-foreground">
                    {format(new Date(log.created_at), "h:mm a")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
