"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, FolderOpen, Trash2, Edit } from "lucide-react"
import type { Skill, Category } from "@/lib/types"
import { AddSkillDialog } from "./add-skill-dialog"
import { AddCategoryDialog } from "./add-category-dialog"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

interface SkillsContentProps {
  skills: Skill[]
  categories: Category[]
}

export function SkillsContent({ skills, categories }: SkillsContentProps) {
  const [addSkillDialogOpen, setAddSkillDialogOpen] = useState(false)
  const [addCategoryDialogOpen, setAddCategoryDialogOpen] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleDeleteSkill = async (skillId: string, skillName: string) => {
    if (!confirm(`Are you sure you want to delete "${skillName}"?`)) return

    const supabase = createClient()
    const { error } = await supabase.from("skills").delete().eq("id", skillId)

    if (error) {
      toast({
        title: "Error",
        description: "Failed to delete skill",
        variant: "destructive",
      })
    } else {
      toast({
        title: "Skill deleted",
        description: `"${skillName}" has been deleted`,
      })
      router.refresh()
    }
  }

  const handleDeleteCategory = async (
    categoryId: string,
    categoryName: string
  ) => {
    if (!confirm(`Are you sure you want to delete "${categoryName}"?`)) return

    const supabase = createClient()
    const { error } = await supabase
      .from("categories")
      .delete()
      .eq("id", categoryId)

    if (error) {
      toast({
        title: "Error",
        description: "Failed to delete category",
        variant: "destructive",
      })
    } else {
      toast({
        title: "Category deleted",
        description: `"${categoryName}" has been deleted`,
      })
      router.refresh()
    }
  }

  return (
    <div className="container mx-auto space-y-8 px-4 py-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Skills</h1>
          <p className="text-muted-foreground">
            Manage your skills and categories
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => setAddCategoryDialogOpen(true)}
            className="gap-2"
          >
            <FolderOpen className="h-4 w-4" />
            Add Category
          </Button>
          <Button
            onClick={() => setAddSkillDialogOpen(true)}
            className="gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Skill
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Categories ({categories.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {categories.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <FolderOpen className="mb-4 h-12 w-12 text-muted-foreground/50" />
                <p className="mb-2 text-sm text-muted-foreground">
                  No categories yet
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAddCategoryDialogOpen(true)}
                >
                  Create a category
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {categories.map((category) => (
                  <div
                    key={category.id}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="h-4 w-4 rounded-full"
                        style={{ backgroundColor: category.color }}
                      />
                      <span className="font-medium">{category.name}</span>
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() =>
                        handleDeleteCategory(category.id, category.name)
                      }
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>All Skills ({skills.length})</CardTitle>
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
                {skills.map((skill) => (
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
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          {skill.category && <span>{skill.category.name}</span>}
                          {skill.target_hours_per_week > 0 && (
                            <span>
                              {skill.target_hours_per_week}h/week goal
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() => handleDeleteSkill(skill.id, skill.name)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <AddSkillDialog
        open={addSkillDialogOpen}
        onOpenChange={setAddSkillDialogOpen}
        categories={categories}
      />

      <AddCategoryDialog
        open={addCategoryDialogOpen}
        onOpenChange={setAddCategoryDialogOpen}
      />
    </div>
  )
}
