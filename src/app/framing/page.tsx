import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Heart } from "lucide-react";

export default function FramingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-4 text-center">
      <div className="max-w-xl space-y-10">
        <div className="mx-auto w-20 h-20 rounded-full bg-accent flex items-center justify-center text-accent-foreground animate-pulse">
          <Heart className="w-10 h-10 fill-current" />
        </div>
        
        <div className="space-y-6">
          <h1 className="text-3xl md:text-5xl font-bold text-foreground leading-tight">
            You don&apos;t need a perfect plan.
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed">
            Just one idea is enough to begin. We&apos;re here to help you clear the fog and take that first small step.
          </p>
        </div>

        <div className="pt-6">
          <Button size="lg" asChild className="px-12 py-7 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all">
            <Link href="/start">Continue</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
