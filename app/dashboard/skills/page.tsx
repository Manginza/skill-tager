import { createClient } from "@/lib/supabase/server"
import { SkillsContent } from "@/components/dashboard/skills-content"

export default async function SkillsPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const [skillsResult, categoriesResult] = await Promise.all([
    supabase
      .from("skills")
      .select("*, category:categories(*)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("categories")
      .select("*")
      .eq("user_id", user.id)
      .order("name"),
  ])

  return (
    <SkillsContent
      skills={skillsResult.data || []}
      categories={categoriesResult.data || []}
    />
  )
}
