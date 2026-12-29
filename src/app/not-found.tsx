import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <div className="dungeon-panel rounded-xl p-8 max-w-lg text-center">
        <p className="font-mono text-xs text-[var(--accent-ember)] uppercase tracking-widest mb-2">
          ERROR 404 // UNCHARTED CHAMBER
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--accent-gold)] mb-4">
          SECTOR SEALED
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mb-6 leading-relaxed">
          The requested coordinate does not exist in Edward&apos;s dungeon archive. Return to the Sanctuary entrance.
        </p>
        <Link
          href="/"
          className="dungeon-btn inline-block rounded-lg px-5 py-3 bg-[var(--accent-ember)] hover:bg-[var(--accent-ember-hover)] text-white font-mono text-xs font-bold tracking-wider"
        >
          RETURN TO SANCTUARY
        </Link>
      </div>
    </div>
  );
}
