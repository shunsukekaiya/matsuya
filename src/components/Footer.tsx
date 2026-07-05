export function Footer() {
  return (
    <footer className="border-t border-line px-6 py-10 text-center">
      <p className="text-xs tracking-wide text-foreground/50">
        © {new Date().getFullYear()} 菓匠松屋
      </p>
      <p className="mt-1 text-xs tracking-wide text-foreground/40">
        Designed by Proumi Partners
      </p>
    </footer>
  );
}
