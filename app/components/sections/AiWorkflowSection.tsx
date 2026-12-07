import { SectionShell } from "../SectionShell";
import { Collapsible } from "../Collapsible";
import { RichText } from "../RichText";
import { AgentLogo } from "../AgentLogo";
import type { Block } from "../types";

/** One stage of the working loop (think, plan, delegate, ...). */
export interface WorkflowStep {
  label: string;
  text: string;
}

/** A coding agent / harness. `logo` is a bundled key (`claude`, `openai`) or a
 *  simpleicons.org slug; omit it for a monogram. */
export interface AgentTool {
  name: string;
  logo?: string;
  status: string;
  note?: string;
  tags?: string[];
}

export interface AiWorkflowData {
  heading: string;
  collapsedHeight?: string;
  intro: Block[];
  steps: WorkflowStep[];
  toolsLabel: string;
  tools: AgentTool[];
  alsoTried?: { label: string; items: string[] };
  closing?: Block[];
}

export function AiWorkflowSection({ title, data }: { title: string; data: AiWorkflowData }) {
  return (
    <SectionShell title={title}>
      <div className="rounded-xl border border-gray-200 dark:border-gray-700 p-6 sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <span className="text-lg font-semibold text-black dark:text-white">{data.heading}</span>
          <div className="flex shrink-0 items-center gap-3">
            {data.tools.filter((tool) => tool.logo).map((tool) => (
              <AgentLogo key={tool.name} logo={tool.logo} name={tool.name} />
            ))}
          </div>
        </div>

        <Collapsible
          collapsedHeight={data.collapsedHeight ?? "max-h-48"}
          className="space-y-3 text-base leading-relaxed text-gray-600 dark:text-gray-400"
        >
          <RichText blocks={data.intro} />

          <ul className="list-disc list-inside space-y-1 pl-2">
            {data.steps.map((step) => (
              <li key={step.label}>
                <strong className="font-medium text-black dark:text-white">{step.label}:</strong> {step.text}
              </li>
            ))}
          </ul>

          <p className="pt-2 font-medium text-black dark:text-white">{data.toolsLabel}</p>
          <ul className="space-y-3">
            {data.tools.map((tool) => (
              <li key={tool.name} className="flex gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center">
                  <AgentLogo logo={tool.logo} name={tool.name} />
                </span>
                <span>
                  <strong className="font-medium text-black dark:text-white">{tool.name}</strong>
                  <span className="text-sm text-gray-400 dark:text-gray-500"> · {tool.status}</span>
                  {tool.note && <> · {tool.note}</>}
                  {tool.tags && <span className="text-sm text-gray-400 dark:text-gray-500"> ({tool.tags.join(", ")})</span>}
                </span>
              </li>
            ))}
          </ul>
          {data.alsoTried && (
            <p>
              {data.alsoTried.label}: {data.alsoTried.items.join(", ")}.
            </p>
          )}

          {data.closing && <RichText blocks={data.closing} />}
        </Collapsible>
      </div>
    </SectionShell>
  );
}
