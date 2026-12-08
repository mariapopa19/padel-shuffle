export default function App() {
  return (
    <main className="min-h-dvh bg-bg text-ink font-body p-6">
      <h1 className="font-display text-4xl font-bold">Padel Shuffle</h1>
      <p className="text-muted mt-2">v1 is starting.</p>

      <div className="mt-6 flex gap-3">
        <span className="rounded-lg bg-team-a px-4 py-2 text-white">Team A</span>
        <span className="rounded-lg bg-team-b px-4 py-2 text-white">Team B</span>
        <span className="rounded-lg bg-ball px-4 py-2 text-on-ball">Ball</span>
      </div>
    </main>
  );
}
