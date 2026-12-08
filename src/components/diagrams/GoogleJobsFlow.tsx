import { Arrow, Bars, DiagramFrame, Node } from "./parts";

const steps = [
  { title: "Job data", detail: "Backend exposes every field Google needs" },
  { title: "Job page", detail: "Next.js renders complete JobPosting JSON-LD" },
  { title: "Validation", detail: "Rich Results Test + Search Console, 0 invalid" },
  { title: "Google Jobs", detail: "Listing shows inside search results" },
  { title: "Shine.com", detail: "Candidate lands and registers" },
];

export default function GoogleJobsFlow() {
  return (
    <DiagramFrame
      label="How a job reaches Google Jobs"
      caption="Each of the 200K+ job pages follows this path. The work was making steps 1–3 complete and valid, so pages became eligible for step 4."
    >
      <ol className="flex flex-col md:flex-row md:items-stretch">
        {steps.map((s, i) => (
          <li key={s.title} className="flex flex-col md:flex-1 md:flex-row">
            <Node
              step={`0${i + 1}`}
              title={s.title}
              detail={s.detail}
              tone={i < 3 ? "accent" : "default"}
            />
            {i < steps.length - 1 && <Arrow />}
          </li>
        ))}
      </ol>

      <div className="mt-8">
        <p className="mb-3 text-sm font-medium text-fg">Registrations per day from Google Jobs</p>
        <Bars
          srSummary="Registrations per day from Google Jobs went from about 100 before the fix to about 900 after, roughly 9 times more."
          rows={[
            { label: "Before", display: "~100", value: 11, tone: "before" },
            { label: "After", display: "~900  ·  9x", value: 100, tone: "after" },
          ]}
        />
      </div>
    </DiagramFrame>
  );
}
