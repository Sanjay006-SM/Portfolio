export function Footer() {
  return (
    <footer className="border-t hairline">
      <div className="mx-auto max-w-6xl px-4 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm">
          <span className="inline-block size-2 rounded-full bg-foreground" />
          <span className="font-semibold">S.M. Sanjay</span>
          <span className="text-muted-foreground">— AI & Data Science · Embedded · Software</span>
        </div>
        <div className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} S.M. Sanjay. Designed & built with care.
        </div>
      </div>
    </footer>
  );
}
