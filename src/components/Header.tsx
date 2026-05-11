import Link from "next/link";
import { getSession } from "@/lib/auth";
import { Button } from "./ui/button";
import { logout } from "@/app/actions/auth";

export async function Header() {
  const session = await getSession();

  return (
    <header className="border-b border-border bg-background/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold">0</div>
          StepZero
        </Link>
        <nav className="flex items-center gap-6">
          {session ? (
            <>
              <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Dashboard
              </Link>
              <div className="flex items-center gap-4">
                <span className="text-xs text-muted-foreground hidden md:inline-block">{session.user.email}</span>
                <form action={logout}>
                  <Button variant="ghost" size="sm" className="text-sm font-medium">
                    Sign Out
                  </Button>
                </form>
              </div>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Sign In
              </Link>
              <Link href="/signup">
                <Button size="sm" className="rounded-xl">
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
