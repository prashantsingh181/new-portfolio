import { Arrow, Bars, DiagramFrame, Node } from "./parts";

export default function MfeArchitecture() {
  return (
    <DiagramFrame
      label="Where candidate pages are served from"
      caption="Migrated pages kept their URLs, so already-indexed pages kept their rankings. LCP is shown relative to the old app (100%)."
    >
      <div className="flex flex-col items-stretch">
        <Node title="Request for a candidate page" detail="Same URL as before the migration" />
        <Arrow horizontal={false} />
        <Node title="Routed by URL path" tone="muted" />
        <Arrow horizontal={false} />

        <div className="grid gap-3 sm:grid-cols-2">
          <Node
            tone="accent"
            title="Next.js micro-frontend"
            detail="Key candidate pages, migrated. Server-renders what's above the fold first and defers the rest."
          />
          <Node
            tone="muted"
            title="Legacy SSR app"
            detail="Pages not yet migrated keep working unchanged."
          />
        </div>

        <Arrow horizontal={false} />
        <Node title="Shared backend APIs" tone="muted" />
      </div>

      <div className="mt-8">
        <p className="mb-3 text-sm font-medium text-fg">Largest Contentful Paint (relative)</p>
        <Bars
          srSummary="Largest Contentful Paint on migrated pages dropped by 40 percent compared with the legacy app."
          rows={[
            { label: "Legacy", display: "100%", value: 100, tone: "before" },
            { label: "Next.js", display: "60%  ·  −40%", value: 60, tone: "after" },
          ]}
        />
      </div>
    </DiagramFrame>
  );
}
