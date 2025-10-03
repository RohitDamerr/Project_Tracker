import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-4">Issue Tracker</h1>
      <p className="mb-8">The best way to track your issues.</p>
      <Button>Get Started</Button>
    </main>
  );
}