import { createClient } from "@/lib/supabase/server"
import { GoalsContent } from "@/components/dashboard/goals-content"
import { format, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from "date-fns"

export default async function GoalsPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const today = format(new Date(), "yyyy-MM-dd")
  const weekStart = format(startOfWeek(new Date()), "yyyy-MM-dd")
  const weekEnd = format(endOfWeek(new Date()), "yyyy-MM-dd")
  const monthStart = format(startOfMonth(new Date()), "yyyy-MM-dd")
  const monthEnd = format(endOfMonth(new Date()), "yyyy-MM-dd")

  const [goalsResult, skillsResult, logsToday, logsWeek, logsMonth] =
    await Promise.all([
      supabase
        .from("goals")
        .select("*, skill:skills(*)")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false }),
      supabase
        .from("skills")
        .select("*")
        .eq("user_id", user.id)
        .order("name"),
      supabase
        .from("skill_logs")
        .select("*")
        .eq("user_id", user.id)
        .eq("logged_at", today),
      supabase
        .from("skill_logs")
        .select("*")
        .eq("user_id", user.id)
        .gte("logged_at", weekStart)
        .lte("logged_at", weekEnd),
      supabase
        .from("skill_logs")
        .select("*")
        .eq("user_id", user.id)
        .gte("logged_at", monthStart)
        .lte("logged_at", monthEnd),
    ])

  return (
    <GoalsContent
      goals={goalsResult.data || []}
      skills={skillsResult.data || []}
      logsToday={logsToday.data || []}
      logsWeek={logsWeek.data || []}
      logsMonth={logsMonth.data || []}
    />
  )
}
