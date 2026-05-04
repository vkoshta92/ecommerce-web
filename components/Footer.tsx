export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/90 py-8">
      <div className="container grid gap-6 text-sm text-slate-600 sm:grid-cols-2">
        <div>
          <p className="font-semibold text-slate-900">DTack Ecommerce</p>
          <p className="max-w-xl">A modern shopping experience with login, cart management, and checkout support using Stripe and MongoDB.</p>
        </div>
        <div className="space-y-2">
          <p>Built with Next.js, Tailwind CSS, MongoDB, NextAuth, and Stripe.</p>
          <p>Designed for fast product browsing, secure authentication, and checkout flows.</p>
        </div>
      </div>
    </footer>
  );
}
