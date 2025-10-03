import { Link, NavLink, Outlet } from "react-router-dom";

const navItems = [
  { href: "https://6ae2f44fbbb843748d70b80123044f13-96c31799-d0e9-4d0a-abb4-043e2c.fly.dev/#biografia", label: "Biografía" },
  { href: "https://6ae2f44fbbb843748d70b80123044f13-96c31799-d0e9-4d0a-abb4-043e2c.fly.dev/obras", label: "Obras" },
  { href: "https://6ae2f44fbbb843748d70b80123044f13-96c31799-d0e9-4d0a-abb4-043e2c.fly.dev/proximamente", label: "Próximamente" },
  { href: "https://6ae2f44fbbb843748d70b80123044f13-96c31799-d0e9-4d0a-abb4-043e2c.fly.dev/lectura", label: "Lectura" },
  { href: "/audiolibros", label: "Audiolibros" },
  { href: "/#contacto", label: "Contacto" },
];

export default function SiteLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="relative">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F1e07f7a007ce46debac007bf01d7c40c%2F63f8cfeca53e415eb1312c14b7bfa7b1?format=webp&width=256"
            alt="Kaida Sterling logo"
            className="h-10 w-10 rounded-full ring-2 ring-primary/30 group-hover:ring-primary shadow-glow-pink transition animate-glow"
          />
          <span className="text-xl font-semibold tracking-wide">Kaida Sterling</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="/obras"
          className="inline-flex items-center rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-glow-pink hover:scale-[1.02] active:scale-[0.98] transition"
        >
          Explorar obras
        </a>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t mt-16">
      <div className="container py-10 grid gap-6 md:grid-cols-2 items-center">
        <div className="flex items-center gap-3">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F1e07f7a007ce46debac007bf01d7c40c%2F63f8cfeca53e415eb1312c14b7bfa7b1?format=webp&width=128"
            alt="Kaida Sterling logo pequeño"
            className="h-10 w-10 rounded-full ring-1 ring-primary/30"
          />
          <div>
            <p className="font-semibold">Kaida Sterling</p>
            <p className="text-sm text-muted-foreground">Donde las palabras no se quedan quietas.</p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground md:text-right">
          © {new Date().getFullYear()} Kaida Sterling. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
