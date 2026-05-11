"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { PartyPopper } from "lucide-react";

export default function SuccessPage() {
  const [firstAction, setFirstAction] = useState("Research your first steps.");

  useEffect(() => {
    const pendingPlanStr = localStorage.getItem("pendingPlan") || localStorage.getItem("lastGeneratedPlan");
    if (pendingPlanStr) {
      try {
        const plan = JSON.parse(pendingPlanStr);
        if (plan.firstAction) {
          setFirstAction(plan.firstAction);
        }
      } catch (e) {
        console.error("Failed to parse plan from localStorage");
      }
    }
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-4 text-center">
      <div className="max-w-md w-full space-y-8 animate-in fade-in zoom-in duration-700">
        <div className="mx-auto w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          <PartyPopper className="w-12 h-12" />
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-foreground">You're all set!</h1>
          <p className="text-xl text-muted-foreground font-light">
            Your idea is saved. Your next step is ready when you are.
          </p>
        </div>

        <Card className="rounded-3xl border-primary/20 bg-primary/5">
          <CardContent className="p-6 flex items-center gap-4 text-left">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground flex-shrink-0 font-bold">
              1
            </div>
            <div>
              <p className="text-sm font-semibold text-primary uppercase tracking-wider">Next Step</p>
              <p className="text-lg text-foreground font-medium leading-tight">{firstAction}</p>
            </div>
          </CardContent>
        </Card>

        <div className="pt-4">
          <Button size="lg" asChild className="w-full h-16 rounded-2xl text-lg font-bold shadow-lg shadow-primary/20">
            <Link href="/dashboard">Go to dashboard</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
