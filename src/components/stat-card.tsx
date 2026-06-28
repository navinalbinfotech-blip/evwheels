type StatCardProps = {
  label: string;
  value: string;
  note: string;
};

export function StatCard({ label, value, note }: StatCardProps) {
  return (
    <article className="rounded border border-white/15 bg-white/10 p-5">
      <p className="text-sm font-semibold uppercase tracking-wide text-white/60">{label}</p>
      <p className="mt-2 text-3xl font-bold">{value}</p>
      <p className="mt-2 text-sm leading-6 text-white/70">{note}</p>
    </article>
  );
}
