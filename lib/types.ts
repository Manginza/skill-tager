export interface Profile {
  id: string
  display_name: string | null
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  user_id: string
  name: string
  color: string
  icon: string
  created_at: string
}

export interface Skill {
  id: string
  user_id: string
  category_id: string | null
  name: string
  description: string | null
  target_hours_per_week: number
  created_at: string
  updated_at: string
  category?: Category | null
}

export interface SkillLog {
  id: string
  user_id: string
  skill_id: string
  logged_at: string
  duration_minutes: number
  notes: string | null
  created_at: string
  skill?: Skill
}

export interface Goal {
  id: string
  user_id: string
  skill_id: string | null
  title: string
  description: string | null
  target_type: "daily" | "weekly" | "monthly"
  target_value: number
  target_unit: "minutes" | "hours" | "sessions"
  is_active: boolean
  created_at: string
  updated_at: string
  skill?: Skill | null
}

export interface DashboardStats {
  totalSkills: number
  totalMinutesToday: number
  currentStreak: number
  weeklyProgress: number
}
