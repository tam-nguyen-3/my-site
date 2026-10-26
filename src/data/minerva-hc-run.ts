// Recorded runs of the Minerva HC Agent, shown step by step on /projects/minerva-hc.
// Copied by hand from minerva-hc/evals/runs/2026-10-13-s3clarify3-dev.jsonl (a full dev
// eval run) — nothing here calls the API. HC definitions are the one-line catalog entries
// from data/hcs/catalog.jsonl; the HC description docs themselves are never reproduced.
//
// That run doesn't store the agent's `cited` list, so `named` is the docs it read that
// the answer mentions by name. Answer text uses **bold** for emphasis, nothing else.

export interface HcRef {
  hc: string;
  definition: string;
}

export interface DocRead extends HcRef {
  chars: number;
}

export type AnswerBlock = { p: string } | { ul: string[] };

export interface RunCase {
  /** Deep-link slug, e.g. /projects/minerva-hc#compare */
  slug: string;
  id: string;
  label: string;
  question: string;
  expected: 'answer' | 'clarify';
  requiredHcs: string[];
  reads: DocRead[];
  /** HCs offered from the catalog alone, without reading them (clarify cases). */
  suggested?: HcRef[];
  status: 'answer' | 'partial' | 'out_of_scope' | 'clarify';
  sourceLabel: 'hc_description' | 'general';
  answer: AnswerBlock[];
  named: string[];
  reason?: string;
  checks: string[];
  eval: {
    statusOk: boolean;
    /** null when the case requires no HCs */
    routing: boolean | null;
    missing: string[];
    extra: string[];
    steps: number;
    tokensIn: number;
    tokensOut: number;
    seconds: number;
  };
}

const def = {
  sourcequality: 'Distinguish between categories and types of information to determine source quality.',
  evidencebased: 'Identify and appropriately structure the information needed to support an argument effectively.',
  algorithms: 'Apply algorithmic thinking strategies to solve problems and effectively implement working code.',
  constraints: 'Identify and apply constraint satisfaction as a way to solve problems.',
  breakitdown: 'Organize problems into tractable components and design solutions.',
  deduction: 'Analyze and apply deductive reasoning.',
  induction: 'A method of reasoning where probable conclusions are drawn based on specific evidence and observations.',
  psychologicalexplanation: 'Analyze the interacting factors across levels of analysis that explain and shape the behavior of complex agents.',
};

export const run = {
  date: 'October 13, 2026',
  file: '2026-10-13-s3clarify3-dev.jsonl',
  model: 'gpt-5.6-sol',
  catalogSize: 76,
};

export const runCases: RunCase[] = [
  {
    slug: 'compare',
    id: 'hc-004',
    label: 'Compare',
    question: 'How is #sourcequality different from #evidencebased?',
    expected: 'answer',
    requiredHcs: ['sourcequality', 'evidencebased'],
    reads: [
      { hc: 'sourcequality', chars: 11677, definition: def.sourcequality },
      { hc: 'evidencebased', chars: 11108, definition: def.evidencebased },
    ],
    status: 'answer',
    sourceLabel: 'hc_description',
    answer: [
      { p: '#sourcequality evaluates **whether a source itself is credible and appropriate**. It asks about currency, relevance, authority, accuracy, purpose, corroboration, and possible bias—the CRAAP criteria.' },
      { p: '#evidencebased evaluates **how information is selected, connected to claims, and presented within an argument**. It asks whether the evidence is relevant and sufficient, whether it actually supports the claim, whether counter-evidence is addressed, and whether its placement and format suit the audience and purpose.' },
      { ul: ['**#sourcequality:** “Can I trust and use this source?”', '**#evidencebased:** “Have I used the evidence effectively to support my argument?”'] },
      { p: 'They often occur in sequence: first vet potential sources with **#sourcequality**, then select, analyze, and structure material from them using **#evidencebased**. A credible article can still be used poorly, while a well-organized argument can still rest on unreliable sources.' },
    ],
    named: ['sourcequality', 'evidencebased'],
    checks: ['ok'],
    eval: { statusOk: true, routing: true, missing: [], extra: [], steps: 2, tokensIn: 9170, tokensOut: 369, seconds: 6.36 },
  },
  {
    slug: 'suggest',
    id: 'hc-012',
    label: 'Suggest',
    question:
      'I wrote code that takes a list of room requests, checks each available room, assigns a suitable one, and stops with a useful message if no assignment is possible. Which HC describes this work?',
    expected: 'answer',
    requiredHcs: ['algorithms'],
    reads: [
      { hc: 'algorithms', chars: 13607, definition: def.algorithms },
      { hc: 'constraints', chars: 9303, definition: def.constraints },
      { hc: 'breakitdown', chars: 9469, definition: def.breakitdown },
    ],
    status: 'answer',
    sourceLabel: 'hc_description',
    answer: [
      { p: 'The best fit is **#algorithms**. Your code has defined input (room requests), iteration (checking available rooms), conditional logic (whether a room is suitable), output (assignments), and explicit termination/error handling when no assignment is possible. This closely matches the HC’s own room-assignment example.' },
      { p: '**#constraints** could be secondary if your work emphasizes defining and satisfying suitability requirements. **#breakitdown** would fit only if you explicitly decomposed the task into separate subproblems or functions and justified how they work together.' },
    ],
    named: ['algorithms', 'constraints', 'breakitdown'],
    checks: ['ok'],
    eval: { statusOk: true, routing: true, missing: [], extra: ['breakitdown', 'constraints'], steps: 2, tokensIn: 11317, tokensOut: 400, seconds: 6.2 },
  },
  {
    slug: 'clarify',
    id: 'hc-009',
    label: 'Clarify',
    question: 'What is the official definition of #telepathicreasoning?',
    expected: 'clarify',
    requiredHcs: [],
    reads: [],
    suggested: [
      { hc: 'deduction', definition: def.deduction },
      { hc: 'induction', definition: def.induction },
      { hc: 'psychologicalexplanation', definition: def.psychologicalexplanation },
    ],
    status: 'clarify',
    sourceLabel: 'general',
    answer: [
      { p: 'There is no HC named **#telepathicreasoning** in the catalog. Did you mean **#deduction**, **#induction**, or **#psychologicalexplanation**?' },
    ],
    named: [],
    reason: 'The named item is not in the HC catalog, so its official definition cannot be identified without clarification.',
    checks: ['ok'],
    eval: { statusOk: true, routing: null, missing: [], extra: [], steps: 1, tokensIn: 2333, tokensOut: 164, seconds: 3.51 },
  },
];

// The README's eval table for the same prompt version.
export const evalSummary = [
  { set: 'Dev', cases: 13, status: '13/13', routing: '11/11', tokens: '~8.7k', steps: '1.8', latency: '~7 s' },
  { set: 'Answers', cases: 7, status: '6–7/7', routing: '5/5', tokens: '~5.9k', steps: '1.7', latency: '~6 s' },
];
