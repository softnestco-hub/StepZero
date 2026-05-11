import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

export default function DesignSystemPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-16">
      <section className="space-y-4">
        <h1 className="text-4xl font-bold text-foreground">Design System</h1>
        <p className="text-muted-foreground text-lg">
          A soft, minimal, and calm UI for StepZero.
        </p>
      </section>

      <section className="space-y-8">
        <h2 className="text-2xl font-semibold border-b pb-2">Colors</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <div className="h-20 rounded-2xl bg-primary" />
            <p className="text-sm font-medium">Primary (Sage)</p>
          </div>
          <div className="space-y-2">
            <div className="h-20 rounded-2xl bg-secondary border" />
            <p className="text-sm font-medium">Secondary (Stone)</p>
          </div>
          <div className="space-y-2">
            <div className="h-20 rounded-2xl bg-accent" />
            <p className="text-sm font-medium">Accent (Blue)</p>
          </div>
          <div className="space-y-2">
            <div className="h-20 rounded-2xl bg-muted border" />
            <p className="text-sm font-medium">Muted</p>
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <h2 className="text-2xl font-semibold border-b pb-2">Buttons</h2>
        <div className="flex flex-wrap gap-4 items-center">
          <Button variant="primary">Primary Button</Button>
          <Button variant="secondary">Secondary Button</Button>
          <Button variant="outline">Outline Button</Button>
          <Button variant="ghost">Ghost Button</Button>
        </div>
        <div className="flex flex-wrap gap-4 items-center">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large Button</Button>
        </div>
      </section>

      <section className="space-y-8">
        <h2 className="text-2xl font-semibold border-b pb-2">Typography</h2>
        <div className="space-y-4">
          <h1 className="text-5xl font-bold">Heading 1</h1>
          <h2 className="text-4xl font-semibold">Heading 2</h2>
          <h3 className="text-3xl font-medium">Heading 3</h3>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Body large: Turn any idea into a simple, 7-day action plan. Focus on execution, not perfection.
          </p>
          <p className="text-base text-muted-foreground leading-relaxed">
            Body base: Clearly state what NOT to focus on yet (to reduce overwhelm). This tool should reduce decision fatigue and turn ideas into execution.
          </p>
        </div>
      </section>

      <section className="space-y-8">
        <h2 className="text-2xl font-semibold border-b pb-2">Inputs</h2>
        <div className="max-w-md space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Idea Title</label>
            <Input placeholder="What's your idea?" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Description</label>
            <Textarea placeholder="Tell us more..." />
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <h2 className="text-2xl font-semibold border-b pb-2">Badges</h2>
        <div className="flex gap-2">
          <Badge variant="default">Completed</Badge>
          <Badge variant="secondary">In Progress</Badge>
          <Badge variant="accent">New</Badge>
          <Badge variant="outline">Not Started</Badge>
        </div>
      </section>

      <section className="space-y-8">
        <h2 className="text-2xl font-semibold border-b pb-2">Cards</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Micro-SaaS for Task Management</CardTitle>
              <CardDescription>A simple tool for neurodivergent individuals.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                The core goal is to reduce overwhelm and execution paralysis by converting "ideas" into clear, small, actionable steps.
              </p>
            </CardContent>
            <CardFooter className="justify-between">
              <Badge variant="secondary">In Progress</Badge>
              <Button variant="ghost" size="sm">View Plan</Button>
            </CardFooter>
          </Card>
        </div>
      </section>
    </div>
  );
}
