export const metadata = {
  title: "Dealer Portal",
  description: "Register as an EV dealer, manage inventory, receive leads and track listing performance."
};

export default function DealersPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-10 md:px-8">
      <h1 className="text-3xl font-bold">Dealer portal</h1>
      <p className="mt-3 max-w-3xl text-road/70">
        Dealer onboarding will include GST verification, document upload, listing workflow, lead dashboard and subscription plans.
      </p>
      <section className="mt-8 grid gap-5 md:grid-cols-3">
        {["Free trial", "Growth", "Premium"].map((plan) => (
          <article className="rounded border border-black/10 bg-white p-5 shadow-soft" key={plan}>
            <h2 className="text-xl font-bold">{plan}</h2>
            <p className="mt-3 text-sm leading-6 text-road/70">
              Plan placeholder for dealer listing limits, lead visibility, analytics and sponsored placement.
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
