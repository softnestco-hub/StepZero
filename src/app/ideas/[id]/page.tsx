import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Circle, Lightbulb, Zap, Calendar, Target, Ban } from "lucide-react";
import { db } from "@/db";
import { ideas } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { redirect, notFound } from "next/navigation";

export default async function IdeaPlanPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  const idea = await db
    .select()
    .from(ideas)
    .where(and(eq(ideas.id, id), eq(ideas.userId, session.user.id)))
    .get();

  if (!idea) {
    notFound();
  }

  const sevenDayPlan = idea.sevenDayPlan as { day: number; task: string }[] || [];
  const notNowList = idea.notNowList as string[] || [];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <Link href="/dashboard" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-4">
        <ArrowLeft className="w-4 h-4 mr-1" />
        Back to Dashboard
      </Link>

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant={idea.status === 'completed' ? 'default' : idea.status === 'in_progress' ? 'accent' : 'secondary'} className="rounded-lg">
            {idea.status === 'completed' ? 'Completed' : idea.status === 'in_progress' ? 'In Progress' : 'Not Started'}
          </Badge>
          <span className="text-sm text-muted-foreground">
            Created on {idea.createdAt ? new Date(idea.createdAt).toLocaleDateString() : "Unknown"}
          </span>
        </div>
        <h1 className="text-4xl font-bold text-foreground tracking-tight">{idea.title}</h1>
        <p className="text-xl text-muted-foreground">{idea.description}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-primary" />
              Simplified Idea
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground leading-relaxed italic">
              "{idea.simplifiedIdea || "Generating..."}"
            </p>
          </CardContent>
        </Card>

        <Card className="bg-accent/10 border-accent/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Zap className="w-5 h-5 text-accent-foreground" />
              First Action (≤ 30 mins)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground font-medium">
              {idea.firstAction || "Identifying..."}
            </p>
            {idea.firstAction && (
              <Button className="mt-4 w-full rounded-xl" size="sm">
                Complete First Action
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
        <div className="md:col-span-2 space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">7-Day Micro Plan</h2>
          </div>
          
          <div className="space-y-3">
            {sevenDayPlan.length > 0 ? (
              sevenDayPlan.map((step) => (
                <div key={step.day} className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors group">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-sm font-bold text-secondary-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    {step.day}
                  </div>
                  <div className="flex-grow pt-1">
                    <p className="text-foreground leading-snug">{step.task}</p>
                  </div>
                  <button className="flex-shrink-0 mt-1 text-muted-foreground hover:text-primary">
                    <Circle className="w-5 h-5" />
                  </button>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground italic">Plan is being generated...</p>
            )}
          </div>
        </div>

        <div className="space-y-8">
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-bold">Success Metric</h3>
            </div>
            <Card className="bg-muted/50 border-none">
              <CardContent className="p-4">
                <p className="text-sm text-foreground">
                  {idea.successMetric || "TBD"}
                </p>
              </CardContent>
            </Card>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-2 text-destructive">
              <Ban className="w-5 h-5" />
              <h3 className="text-lg font-bold">"Not Now" List</h3>
            </div>
            {notNowList.length > 0 ? (
              <ul className="space-y-2">
                {notNowList.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground italic">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-muted-foreground flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground italic">Focus list coming soon.</p>
            )}
            <p className="text-xs text-muted-foreground pt-2">
              Stay focused on execution. These can wait until your plan is complete.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
