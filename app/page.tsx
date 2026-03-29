import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Zap,
  Target,
  BarChart3,
  Clock,
  Flame,
  FolderOpen,
  ArrowRight,
  CheckCircle2,
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Zap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold">SkillTracker</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/auth/login">
              <Button variant="ghost">Sign in</Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden py-20 md:py-32">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
          <div className="container mx-auto px-4 text-center">
            <div className="mx-auto max-w-3xl">
              <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl text-balance">
                Master Any Skill with{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Daily Practice
                </span>
              </h1>
              <p className="mb-8 text-lg text-muted-foreground md:text-xl text-balance">
                Track your progress, build streaks, and achieve your learning
                goals. The simple way to turn practice into mastery.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link href="/auth/sign-up">
                  <Button size="lg" className="gap-2 text-base">
                    Start Tracking Free
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/auth/login">
                  <Button variant="outline" size="lg" className="text-base">
                    Sign in
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y bg-muted/30 py-16">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-3">
              <div className="flex items-center justify-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">Daily Logging</p>
                  <p className="text-muted-foreground">Track every session</p>
                </div>
              </div>
              <div className="flex items-center justify-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10">
                  <Flame className="h-6 w-6 text-orange-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">Build Streaks</p>
                  <p className="text-muted-foreground">Stay motivated</p>
                </div>
              </div>
              <div className="flex items-center justify-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                  <BarChart3 className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold">See Progress</p>
                  <p className="text-muted-foreground">Visualize growth</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                Everything You Need to Level Up
              </h2>
              <p className="text-lg text-muted-foreground">
                Simple yet powerful features to help you track and improve any
                skill
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: Clock,
                  title: "Daily Skill Logging",
                  description:
                    "Log practice sessions with duration and notes. Track what you worked on each day.",
                },
                {
                  icon: BarChart3,
                  title: "Progress Tracking",
                  description:
                    "Visualize your progress with charts, streaks, and statistics over time.",
                },
                {
                  icon: FolderOpen,
                  title: "Skill Categories",
                  description:
                    "Organize skills into categories like coding, music, fitness, and more.",
                },
                {
                  icon: Target,
                  title: "Goals & Reminders",
                  description:
                    "Set daily or weekly goals and track your progress towards achieving them.",
                },
                {
                  icon: Flame,
                  title: "Streak Tracking",
                  description:
                    "Build momentum with streak tracking. See how many days in a row you practiced.",
                },
                {
                  icon: Zap,
                  title: "Quick Logging",
                  description:
                    "Log practice in seconds with a simple, intuitive interface.",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-xl border bg-card p-6 transition-shadow hover:shadow-lg"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t bg-muted/30 py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                Ready to Start Your Journey?
              </h2>
              <p className="mb-8 text-lg text-muted-foreground">
                Join thousands of learners who are mastering new skills every
                day.
              </p>
              <div className="mb-8 flex flex-wrap items-center justify-center gap-4">
                {[
                  "Free to use",
                  "No credit card required",
                  "Track unlimited skills",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/auth/sign-up">
                <Button size="lg" className="gap-2 text-base">
                  Get Started Now
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Zap className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-semibold">SkillTracker</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Built to help you master any skill, one day at a time.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
