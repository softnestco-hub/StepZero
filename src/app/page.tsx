import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-4 text-center">
      <div className="max-w-2xl space-y-12">
        <div className="space-y-6">
          <div className="inline-flex items-center rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground">
            Simple plans for busy minds
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground tracking-tight">
            Welcome to <span className="text-primary">StepZero</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed">
            We help you turn vague ideas into clear, 7-day action plans. 
            Reduce overwhelm and start moving today.
          </p>
        </div>
        <div className="pt-8">
          <Button size="lg" asChild className="px-12 py-7 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
            <Link href="/framing">Start your first idea</Link>
          </Button>
        </div>
        <div className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="space-y-2">
            <h3 className="font-semibold text-foreground">1. Share your idea</h3>
            <p className="text-sm text-muted-foreground text-balance">Just a title and a quick description is all we need to begin.</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-foreground">2. Get a micro-plan</h3>
            <p className="text-sm text-muted-foreground text-balance">We break it down into 7 tiny, achievable steps (≤ 30 mins each).</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-foreground">3. Start building</h3>
            <p className="text-sm text-muted-foreground text-balance">Focus on one small thing today. Momentum over perfection.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
