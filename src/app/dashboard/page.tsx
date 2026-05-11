import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { PlusCircle, Clock, CheckCircle2, Circle } from "lucide-react";
import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { ideas } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  const userIdeas = await db
    .select()
    .from(ideas)
    .where(eq(ideas.userId, session.user.id))
    .orderBy(desc(ideas.updatedAt));

  const formatStatus = (status: string) => {
    return status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "completed": return "default";
      case "in_progress": return "accent";
      default: return "secondary";
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Your Ideas</h1>
          <p className="text-muted-foreground">
            Track your progress and stay focused on one step at a time.
          </p>
        </div>
        <Button asChild className="rounded-2xl gap-2">
          <Link href="/start">
            <PlusCircle className="w-5 h-5" />
            New Idea
          </Link>
        </Button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {userIdeas.map((idea) => (
          <Link key={idea.id} href={`/ideas/${idea.id}`} className="group">
            <Card className="h-full transition-all group-hover:border-primary/50 group-hover:shadow-md">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge 
                    variant={getStatusVariant(idea.status)}
                    className="rounded-lg px-2"
                  >
                    {idea.status === "completed" && <CheckCircle2 className="w-3 h-3 mr-1" />}
                    {idea.status === "in_progress" && <Clock className="w-3 h-3 mr-1" />}
                    {idea.status === "not_started" && <Circle className="w-3 h-3 mr-1" />}
                    {formatStatus(idea.status)}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {idea.updatedAt ? new Date(idea.updatedAt).toLocaleDateString() : "Just now"}
                  </span>
                </div>
                <CardTitle className="group-hover:text-primary transition-colors">
                  {idea.title}
                </CardTitle>
                <CardDescription className="line-clamp-2">
                  {idea.description}
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <div className="w-full bg-secondary h-1.5 rounded-full overflow-hidden">
                   <div 
                    className="bg-primary h-full rounded-full transition-all" 
                    style={{ width: idea.status === "completed" ? "100%" : idea.status === "in_progress" ? "40%" : "0%" }}
                  />
                </div>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>

      {userIdeas.length === 0 && (
        <div className="text-center py-20 bg-muted/30 rounded-3xl border-2 border-dashed border-border">
          <div className="max-w-xs mx-auto space-y-4">
            <p className="text-muted-foreground">
              You haven&apos;t saved any ideas yet. Start your first journey today.
            </p>
            <Button variant="outline" asChild>
              <Link href="/start">Start your first idea</Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
