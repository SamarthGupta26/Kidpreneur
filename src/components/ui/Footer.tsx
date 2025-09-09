export function Footer() {
  return (
    <footer className="border-t border-glass-stroke px-4 py-12 mt-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <div>
          <h3 className="font-display text-lg font-semibold">Kidpreneur</h3>
          <p className="text-text-secondary text-sm mt-2">Where student ideas meet impact.</p>
        </div>
        <div>
          <h4 className="text-sm font-medium text-text-primary">Contact</h4>
          <a href="mailto:samarth.gupta1226@gmail.com" className="text-text-secondary text-sm hover:text-text-primary">samarth.gupta1226@gmail.com</a>
        </div>
        <div className="text-sm text-text-secondary md:text-right">
          <p>© 2025 Kidpreneur. Built by students, for students.</p>
        </div>
      </div>
    </footer>
  );
}


