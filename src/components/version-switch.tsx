import { RotateCw } from "lucide-react";
import { useEffect, useRef } from "react";
import { versions, type VersionId } from "@/lib/versions";

/**
 * A small menu for moving between versions of the site.
 * Plain links on purpose: the other versions are separate documents, not client routes.
 */
export function VersionSwitch({ current }: { current: VersionId }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const menu = ref.current;
    if (!menu) return;
    const onClick = (e: MouseEvent) => {
      if (!menu.contains(e.target as Node)) menu.open = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !menu.open) return;
      menu.open = false;
      menu.querySelector("summary")?.focus();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <details ref={ref} className="group relative shrink-0 font-mono text-xs">
      <summary className="flex h-8 cursor-pointer list-none items-center gap-2 border border-border px-2.5 text-muted-foreground transition-colors select-none hover:text-foreground [&::-webkit-details-marker]:hidden">
        {versions.find((v) => v.id === current)?.label}
        <span
          aria-hidden
          className="-mt-0.5 size-1.5 rotate-45 border-r border-b border-current group-open:mt-1 group-open:rotate-[225deg]"
        />
      </summary>
      <nav
        aria-label="Site version"
        className="absolute top-9 left-0 grid min-w-32 border border-border bg-background p-1 shadow-lg"
      >
        {versions.map((v) => (
          <a
            key={v.id}
            href={v.href}
            aria-current={v.id === current ? "page" : undefined}
            className="flex h-8 items-center px-2 whitespace-nowrap text-muted-foreground hover:bg-muted hover:text-foreground aria-[current=page]:font-semibold aria-[current=page]:text-foreground"
          >
            {v.label}
          </a>
        ))}
      </nav>
    </details>
  );
}

/** Loads the page again from the top. */
export function RefreshButton() {
  return (
    <button
      type="button"
      aria-label="Refresh and start again"
      title="Refresh and start again"
      onClick={() => {
        window.history.replaceState(null, "", window.location.pathname);
        window.scrollTo({ top: 0, behavior: "instant" });
        window.location.reload();
      }}
      className="flex size-8 shrink-0 cursor-pointer items-center justify-center border border-border text-muted-foreground transition-colors hover:text-foreground"
    >
      <RotateCw aria-hidden className="size-3.5" />
    </button>
  );
}
