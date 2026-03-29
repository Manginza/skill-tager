import { createClient } from "@/lib/supabase/server"
import { DashboardContent } from "@/components/dashboard/dashboard-content"
import { format, subDays, startOfWeek, endOfWeek } from "date-fns"

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const today = format(new Date(), "yyyy-MM-dd")
  const weekStart = format(startOfWeek(new Date()), "yyyy-MM-dd")
  const weekEnd = format(endOfWeek(new Date()), "yyyy-MM-dd")

  const [skillsResult, logsToday, logsWeek, categoriesResult] = await Promise.all([
    supabase
      .from("skills")
      .select("*, category:categories(*)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("skill_logs")
      .select("*, skill:skills(*)")
      .eq("user_id", user.id)
      .eq("logged_at", today),
    supabase
      .from("skill_logs")
      .select("*, skill:skills(*)")
      .eq("user_id", user.id)
      .gte("logged_at", weekStart)
      .lte("logged_at", weekEnd),
    supabase
      .from("categories")
      .select("*")
      .eq("user_id", user.id)
      .order("name"),
  ])

  // Calculate streak
  let currentStreak = 0
  let checkDate = new Date()
  let keepChecking = true

  while (keepChecking) {
    const dateStr = format(checkDate, "yyyy-MM-dd")
    const { data: logsForDay } = await supabase
      .from("skill_logs")
      .select("id")
      .eq("user_id", user.id)
      .eq("logged_at", dateStr)
      .limit(1)

    if (logsForDay && logsForDay.length > 0) {
      currentStreak++
      checkDate = subDays(checkDate, 1)
    } else {
      keepChecking = false
    }
  }

  const skills = skillsResult.data || []
  const todayLogs = logsToday.data || []
  const weekLogs = logsWeek.data || []
  const categories = categoriesResult.data || []

  const totalMinutesToday = todayLogs.reduce(
    (sum, log) => sum + log.duration_minutes,
    0
  )
  const totalMinutesWeek = weekLogs.reduce(
    (sum, log) => sum + log.duration_minutes,
    0
  )

  return (
    <DashboardContent
      skills={skills}
      todayLogs={todayLogs}
      weekLogs={weekLogs}
      categories={categories}
      stats={{
        totalSkills: skills.length,
        totalMinutesToday,
        currentStreak,
        weeklyProgress: totalMinutesWeek,
      }}
    />
  )
}
