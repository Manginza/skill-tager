"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Clock, Flame, Zap, FolderOpen } from "lucide-react"
import type { Skill, SkillLog, Category, DashboardStats } from "@/lib/types"
import { LogSkillDialog } from "./log-skill-dialog"
import { AddSkillDialog } from "./add-skill-dialog"
import { RecentActivity } from "./recent-activity"
import { useState } from "react"
import { useRouter } from "next/navigation"

interface DashboardContentProps {
  skills: Skill[]
  todayLogs: SkillLog[]
  weekLogs: SkillLog[]
  categories: Category[]
  stats: DashboardStats
}

export function DashboardContent({
  skills,
  todayLogs,
  categories,
  stats,
}: DashboardContentProps) {
  const [logDialogOpen, setLogDialogOpen] = useState(false)
  const [addSkillDialogOpen, setAddSkillDialogOpen] = useState(false)
  const router = useRouter()

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`
  }

  const statCards = [
    {
      title: "Today's Practice",
      value: formatDuration(stats.totalMinutesToday),
      icon: Clock,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Current Streak",
      value: `${stats.currentStreak} days`,
      icon: Flame,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
    {
      title: "Weekly Total",
      value: formatDuration(stats.weeklyProgress),
      icon: Zap,
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      title: "Total Skills",
      value: stats.totalSkills.toString(),
      icon: FolderOpen,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
  ]

  return (
    <div className="container mx-auto space-y-8 px-4 py-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Track your daily skill practice and progress
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => setAddSkillDialogOpen(true)}
            className="gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Skill
          </Button>
          <Button
            onClick={() => setLogDialogOpen(true)}
            className="gap-2"
            disabled={skills.length === 0}
          >
            <Clock className="h-4 w-4" />
            Log Practice
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`rounded-lg p-2 ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Your Skills</CardTitle>
          </CardHeader>
          <CardContent>
            {skills.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <FolderOpen className="mb-4 h-12 w-12 text-muted-foreground/50" />
                <p className="mb-2 text-sm text-muted-foreground">
                  No skills added yet
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAddSkillDialogOpen(true)}
                >
                  Add your first skill
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {skills.slice(0, 5).map((skill) => (
                  <div
                    key={skill.id}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="h-3 w-3 rounded-full"
                        style={{
                          backgroundColor: skill.category?.color || "#3b82f6",
                        }}
                      />
                      <div>
                        <p className="font-medium">{skill.name}</p>
                        {skill.category && (
                          <p className="text-xs text-muted-foreground">
                            {skill.category.name}
                          </p>
                        )}
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setLogDialogOpen(true)}
                    >
                      Log
                    </Button>
                  </div>
                ))}
                {skills.length > 5 && (
                  <Button
                    variant="link"
                    className="w-full"
                    onClick={() => router.push("/dashboard/skills")}
                  >
                    View all {skills.length} skills
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <RecentActivity logs={todayLogs} />
      </div>

      <LogSkillDialog
        open={logDialogOpen}
        onOpenChange={setLogDialogOpen}
        skills={skills}
      />

      <AddSkillDialog
        open={addSkillDialogOpen}
        onOpenChange={setAddSkillDialogOpen}
        categories={categories}
      />
    </div>
  )
}
