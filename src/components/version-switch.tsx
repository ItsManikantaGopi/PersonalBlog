import { versions, type VersionId } from "@/lib/versions";

/** Plain links on purpose: the other versions are separate documents, not client routes. */
export function VersionSwitch({ current }: { current: VersionId }) {
  return (
    <nav aria-label="Site version" className="flex shrink-0 border border-border">
      {versions.map((v) => (
        <a
          key={v.id}
          href={v.href}
          title={v.title}
          aria-current={v.id === current ? "page" : undefined}
          className="inline-flex h-9 items-center border-l border-border px-2 font-mono sm:px-3 text-xs text-muted-foreground transition-colors first:border-l-0 hover:text-foreground aria-[current=page]:bg-foreground aria-[current=page]:text-background"
        >
          {v.label}
        </a>
      ))}
    </nav>
  );
}
