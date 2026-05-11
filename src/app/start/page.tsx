"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, ArrowRight, MessageSquare, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { generatePlanAction, savePlanAction } from "@/app/actions/ideas";
import { GeneratedPlan } from "@/types/plan";
import { PlanView } from "@/components/PlanView";

export default function StartIdeaPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [niche, setNiche] = useState("");
  const [timeAvailable, setTimeAvailable] = useState("1-3 hours");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<GeneratedPlan | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    setIsGenerating(true);
    try {
      const plan = await generatePlanAction({
        title,
        description,
        niche,
        timeAvailable,
      });
      setGeneratedPlan(plan);
      localStorage.setItem("lastGeneratedPlan", JSON.stringify(plan));
    } catch (error) {
      console.error("Generation failed:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = async () => {
    const data = {
      title,
      description,
      niche,
      timeAvailable,
      ...generatedPlan
    };

    try {
      const result = await savePlanAction(data);
      if (result.success && result.redirectUrl) {
        router.push(result.redirectUrl);
      } else if (result.error === "UNAUTHORIZED") {
        localStorage.setItem("pendingPlan", JSON.stringify(data));
        router.push("/signup");
      } else {
        alert(result.error || "Failed to save plan");
      }
    } catch (error) {
      console.error("Save error:", error);
      alert("An unexpected error occurred.");
    }
  };

  const handleTryAnother = () => {
    setGeneratedPlan(null);
    setTitle("");
    setDescription("");
    setNiche("");
    setTimeAvailable("1-3 hours");
  };

  if (generatedPlan) {
    return (
      <PlanView 
        plan={generatedPlan} 
        title={title} 
        description={description} 
        showSaveOption={true}
        onSave={handleSave}
        onTryAnother={handleTryAnother}
      />
    );
  }

  if (isGenerating) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 animate-pulse text-center px-4">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
        </div>
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-foreground">Creating your plan...</h2>
          <p className="text-xl text-muted-foreground font-light max-w-md mx-auto">
            We're breaking your idea into tiny, manageable steps. 
            Just a few more seconds.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 space-y-12">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl font-bold text-foreground">What's on your mind?</h1>
        <p className="text-xl text-muted-foreground font-light">
          Don't worry about the details yet. Just give us the spark.
        </p>
      </div>

      <Card className="rounded-[2.5rem] p-4 md:p-8 border-primary/10 shadow-2xl shadow-primary/5">
        <CardContent className="p-0 space-y-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-base font-semibold text-foreground px-1">
                  Your idea in a nutshell
                </label>
                <Input 
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. A plant-based meal prep service" 
                  className="h-14 px-6 rounded-2xl"
                />
              </div>

              <div className="space-y-2">
                <label className="text-base font-semibold text-foreground px-1 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  A bit more detail
                </label>
                <Textarea 
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Who is it for? Why are you excited about it?" 
                  className="min-h-[160px] px-6 py-4 rounded-2xl"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground px-1">
                    Optional: Niche
                  </label>
                  <Input 
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    placeholder="e.g. Busy professionals" 
                    className="rounded-xl h-11" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground px-1">
                    Time per week
                  </label>
                  <select 
                    value={timeAvailable}
                    onChange={(e) => setTimeAvailable(e.target.value)}
                    className="flex h-11 w-full rounded-xl border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <option>1-3 hours</option>
                    <option>3-7 hours</option>
                    <option>10+ hours</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Button 
                type="submit"
                size="lg" 
                className="w-full h-16 rounded-2xl text-lg font-bold gap-2 shadow-lg shadow-primary/20"
              >
                <Sparkles className="w-5 h-5 fill-current" />
                Turn this into a plan
                <ArrowRight className="w-5 h-5 ml-1" />
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <p className="text-center text-sm text-muted-foreground">
        You're just one step away from clarity.
      </p>
    </div>
  );
}
