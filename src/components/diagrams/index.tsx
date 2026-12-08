import GoogleJobsFlow from "./GoogleJobsFlow";
import MfeArchitecture from "./MfeArchitecture";

/** Diagrams that case studies and posts can reference by id. */
export const diagrams = {
  "google-jobs-flow": GoogleJobsFlow,
  "mfe-architecture": MfeArchitecture,
} as const;

export type DiagramId = keyof typeof diagrams;

export function Diagram({ id }: { id: DiagramId }) {
  const Component = diagrams[id];
  return <Component />;
}
