import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Lightbulb, Zap, Calendar, Target, Ban, Circle } from "lucide-react";
import { GeneratedPlan } from "@/types/plan";

interface PlanViewProps {
  plan: GeneratedPlan;
  title: string;
  description: string;
  showSaveOption?: boolean;
  onSave?: () => void;
  onTryAnother?: () => void;
}

export function PlanView({ plan, title, description, showSaveOption, onSave, onTryAnother }: PlanViewProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="accent" className="rounded-lg">Generated Plan</Badge>
        </div>
        <h1 className="text-4xl font-bold text-foreground tracking-tight">{title}</h1>
        <p className="text-xl text-muted-foreground">{description}</p>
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
              "{plan.simplifiedIdea}"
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
              {plan.firstAction}
            </p>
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
            {plan.sevenDayPlan.map((step) => (
              <div key={step.day} className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors group">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-sm font-bold text-secondary-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {step.day}
                </div>
                <div className="flex-grow pt-1">
                  <p className="text-foreground leading-snug">{step.task}</p>
                </div>
                <div className="flex-shrink-0 mt-1 text-muted-foreground">
                  <Circle className="w-5 h-5" />
                </div>
              </div>
            ))}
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
                  {plan.successMetric}
                </p>
              </CardContent>
            </Card>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-2 text-destructive">
              <Ban className="w-5 h-5" />
              <h3 className="text-lg font-bold">"Not Now" List</h3>
            </div>
            <ul className="space-y-2">
              {plan.notNowList.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground italic">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-muted-foreground flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {showSaveOption && (
        <div className="mt-12 p-8 rounded-[2.5rem] bg-accent/5 border border-accent/20 text-center space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-foreground">Want to save this and track your progress?</h3>
            <p className="text-muted-foreground">Create an account to keep all your ideas in one place.</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="rounded-2xl px-8 h-14 font-bold" onClick={onSave}>
              Create account
            </Button>
            <Button size="lg" variant="ghost" className="rounded-2xl px-8 h-14" onClick={onTryAnother}>
              Try another idea
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
