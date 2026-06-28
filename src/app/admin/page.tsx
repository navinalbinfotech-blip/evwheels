export const metadata = {
  title: "Admin CMS",
  description: "EVWheelz admin shell for listings, users, dealers, stations, ads and reports."
};

const modules = ["Listings", "Users", "Dealers", "Stations", "Content", "Ads", "Reports", "Audit logs"];

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-10 md:px-8">
      <h1 className="text-3xl font-bold">Admin CMS</h1>
      <p className="mt-3 max-w-3xl text-road/70">
        This protected route will be wired to Supabase Auth and role-based access control after database policies are applied.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {modules.map((module) => (
          <article className="rounded border border-black/10 bg-white p-5 shadow-soft" key={module}>
            <h2 className="font-bold">{module}</h2>
            <p className="mt-2 text-sm text-road/60">Workflow shell ready for implementation.</p>
          </article>
        ))}
      </div>
    </main>
  );
}
