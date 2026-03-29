"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Plus, Target, Trash2, CheckCircle2 } from "lucide-react"
import type { Goal, Skill, SkillLog } from "@/lib/types"
import { AddGoalDialog } from "./add-goal-dialog"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

interface GoalsContentProps {
  goals: Goal[]
  skills: Skill[]
  logsToday: SkillLog[]
  logsWeek: SkillLog[]
  logsMonth: SkillLog[]
}

export function GoalsContent({
  goals,
  skills,
  logsToday,
  logsWeek,
  logsMonth,
}: GoalsContentProps) {
  const [addGoalDialogOpen, setAddGoalDialogOpen] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleDeleteGoal = async (goalId: string, goalTitle: string) => {
    if (!confirm(`Are you sure you want to delete "${goalTitle}"?`)) return

    const supabase = createClient()
    const { error } = await supabase.from("goals").delete().eq("id", goalId)

    if (error) {
      toast({
        title: "Error",
        description: "Failed to delete goal",
        variant: "destructive",
      })
    } else {
      toast({
        title: "Goal deleted",
        description: `"${goalTitle}" has been deleted`,
      })
      router.refresh()
    }
  }

  const calculateProgress = (goal: Goal) => {
    let logs: SkillLog[] = []
    switch (goal.target_type) {
      case "daily":
        logs = logsToday
        break
      case "weekly":
        logs = logsWeek
        break
      case "monthly":
        logs = logsMonth
        break
    }

    if (goal.skill_id) {
      logs = logs.filter((log) => log.skill_id === goal.skill_id)
    }

    let current = 0
    if (goal.target_unit === "sessions") {
      current = logs.length
    } else if (goal.target_unit === "minutes") {
      current = logs.reduce((sum, log) => sum + log.duration_minutes, 0)
    } else if (goal.target_unit === "hours") {
      current =
        logs.reduce((sum, log) => sum + log.duration_minutes, 0) / 60
    }

    const percentage = Math.min((current / goal.target_value) * 100, 100)
    return { current, percentage, isComplete: percentage >= 100 }
  }

  const formatUnit = (value: number, unit: string) => {
    if (unit === "hours") {
      return value >= 1 ? `${value.toFixed(1)}h` : `${Math.round(value * 60)}m`
    }
    if (unit === "minutes") {
      return value >= 60
        ? `${Math.floor(value / 60)}h ${value % 60}m`
        : `${value}m`
    }
    return `${value} ${value === 1 ? "session" : "sessions"}`
  }

  const activeGoals = goals.filter((g) => g.is_active)
  const completedToday = activeGoals.filter(
    (g) => calculateProgress(g).isComplete
  ).length

  return (
    <div className="container mx-auto space-y-8 px-4 py-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Goals</h1>
          <p className="text-muted-foreground">
            Set and track your practice goals
          </p>
        </div>
        <Button onClick={() => setAddGoalDialogOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Goal
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Goals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeGoals.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Completed Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {completedToday}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Completion Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {activeGoals.length > 0
                ? Math.round((completedToday / activeGoals.length) * 100)
                : 0}
              %
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Goals</CardTitle>
        </CardHeader>
        <CardContent>
          {goals.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Target className="mb-4 h-12 w-12 text-muted-foreground/50" />
              <p className="mb-2 text-sm text-muted-foreground">
                No goals set yet
              </p>
              <p className="mb-4 text-xs text-muted-foreground">
                Create goals to track your daily, weekly, or monthly progress
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAddGoalDialogOpen(true)}
              >
                Create your first goal
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {goals.map((goal) => {
                const progress = calculateProgress(goal)
                return (
                  <div
                    key={goal.id}
                    className={`rounded-lg border p-4 ${
                      progress.isComplete ? "border-primary/50 bg-primary/5" : ""
                    }`}
                  >
                    <div className="mb-3 flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        {progress.isComplete ? (
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                            <CheckCircle2 className="h-5 w-5 text-primary" />
                          </div>
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                            <Target className="h-5 w-5 text-muted-foreground" />
                          </div>
                        )}
                        <div>
                          <h3 className="font-semibold">{goal.title}</h3>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span className="capitalize">{goal.target_type}</span>
                            {goal.skill && (
                              <>
                                <span>•</span>
                                <span>{goal.skill.name}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => handleDeleteGoal(goal.id, goal.title)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">
                          {formatUnit(progress.current, goal.target_unit)} of{" "}
                          {goal.target_value}{" "}
                          {goal.target_unit === "sessions"
                            ? goal.target_value === 1
                              ? "session"
                              : "sessions"
                            : goal.target_unit}
                        </span>
                        <span className="font-medium">
                          {Math.round(progress.percentage)}%
                        </span>
                      </div>
                      <Progress value={progress.percentage} className="h-2" />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <AddGoalDialog
        open={addGoalDialogOpen}
        onOpenChange={setAddGoalDialogOpen}
        skills={skills}
      />
    </div>
  )
}
