import { ArrowDown, ArrowRight, ChevronDown, Workflow } from 'lucide-react';
import type { Diagram, DiagramNode } from '@/content/types';
import { cn } from '@/lib/utils';

/*
 * Columns per row at >= md and >= lg. Stages wrap into rows rather than scroll sideways, so 4-6 stages fit
 * the 1120px container. Literal class names so Tailwind sees them.
 */
const MD_COLS: Record<number, string> = { 1: 'md:grid-cols-1', 2: 'md:grid-cols-2', 3: 'md:grid-cols-3' };
const LG_COLS: Record<number, string> = { 1: 'lg:grid-cols-1', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' };

// Width of the row-wrap connector: from the first column's centre to the last column's centre (gap-x-12 = 3rem).
const MD_SPAN: Record<number, string> = { 2: 'md:w-[calc(100%+3rem)]', 3: 'md:w-[calc(200%+6rem)]' };
const LG_SPAN: Record<number, string> = { 2: 'lg:w-[calc(100%+3rem)]', 3: 'lg:w-[calc(200%+6rem)]' };

function columns(stages: number): { md: number; lg: number } {
  return {
    md: stages <= 3 ? stages : stages === 4 ? 2 : 3,
    lg: stages <= 4 ? stages : 3,
  };
}

const stepNumber = (i: number) => String(i + 1).padStart(2, '0');

function Node({ node, step }: { node: DiagramNode; step?: string }) {
  return (
    <div
      className={cn(
        'flex h-full flex-col justify-center rounded-xl border border-line-strong bg-surface-2 px-4',
        step ? 'py-3.5' : 'py-3', // nodes inside a parallel frame sit a little tighter
      )}
    >
      {step ? (
        <span aria-hidden="true" className="mb-1.5 block font-display text-xs font-semibold tabular-nums text-accent-2">
          {step}
        </span>
      ) : null}
      <span className="block text-[15px] font-medium leading-snug text-fg">{node.label}</span>
      {node.caption ? <span className="mt-1 block text-[13px] leading-snug text-muted">{node.caption}</span> : null}
    </div>
  );
}

/**
 * Where a row wraps (>= md), an elbow line runs from the end of the previous row back to this stage, through
 * the row gap: down from the last column, across, and down into the first column with an arrowhead.
 */
function WrapConnector({ i, cols }: { i: number; cols: { md: number; lg: number } }) {
  const atMd = i % cols.md === 0;
  const atLg = i % cols.lg === 0;
  if (!atMd && !atLg) return null;
  return (
    <div
      aria-hidden="true"
      className={cn(
        'absolute bottom-full left-1/2 hidden h-12 text-muted',
        atMd ? cn('md:block', MD_SPAN[cols.md]) : 'md:hidden',
        atLg ? cn('lg:block', LG_SPAN[cols.lg]) : 'lg:hidden',
      )}
    >
      <span className="absolute left-2.5 right-0 top-0 h-1/2 rounded-br-[10px] border-b border-r border-current" />
      <span className="absolute left-0 top-1/2 -mt-px h-1/2 w-[11px] rounded-tl-[10px] border-l border-t border-current" />
      <ChevronDown strokeWidth={1.5} className="absolute -bottom-[3px] left-0 h-3.5 w-3.5 -translate-x-1/2" />
    </div>
  );
}

/** Nodes that run side by side, stacked inside a dashed frame. */
function ParallelGroup({ nodes, step }: { nodes: DiagramNode[]; step: string }) {
  return (
    <div className="flex h-full flex-col rounded-[14px] border border-dashed border-line-strong p-2">
      <p className="flex items-center gap-2 px-2 pb-2 pt-1 text-xs font-medium uppercase tracking-[0.08em] text-muted">
        <span aria-hidden="true" className="font-display font-semibold tabular-nums tracking-normal text-accent-2">
          {step}
        </span>
        In parallel
      </p>
      <ul role="list" className="flex flex-1 flex-col gap-2">
        {nodes.map((node) => (
          <li key={node.id} className="flex-1">
            <Node node={node} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * A system flow drawn in HTML so it reads as text: an ordered list of stages (a stage with several nodes runs
 * them in parallel), decorative arrows between stages, and an optional rail for what supports the whole flow.
 * Horizontal rows at >= md (wrapping with an elbow connector; stages are numbered too), a vertical stack below.
 */
export function FlowDiagram({ diagram }: { diagram: Diagram }) {
  const cols = columns(diagram.steps.length);

  return (
    <figure className="rounded-2xl border border-line bg-surface p-5 md:p-8">
      <figcaption className="font-display text-lg font-semibold tracking-tight text-fg md:text-xl">{diagram.title}</figcaption>

      <ol role="list" className={cn('mt-6 grid gap-10 md:mt-8 md:gap-x-12 md:gap-y-12', MD_COLS[cols.md], LG_COLS[cols.lg])}>
        {diagram.steps.map((nodes, i) => {
          const step = stepNumber(i);
          return (
            <li key={nodes.map((n) => n.id).join('+')} className="relative flex flex-col">
              {i > 0 ? (
                <>
                  {/* Down arrow in the gap above each stage (< md). */}
                  <ArrowDown
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="absolute bottom-full left-1/2 mb-2.5 h-5 w-5 -translate-x-1/2 text-muted md:hidden"
                  />
                  {/* Right arrow in the gap before each stage, except where a row starts (>= md). */}
                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className={cn(
                      'absolute right-full top-1/2 mr-3.5 hidden h-5 w-5 -translate-y-1/2 text-muted',
                      i % cols.md === 0 ? 'md:hidden' : 'md:block',
                      i % cols.lg === 0 ? 'lg:hidden' : 'lg:block',
                    )}
                  />
                  <WrapConnector i={i} cols={cols} />
                </>
              ) : null}
              {nodes.length > 1 ? <ParallelGroup nodes={nodes} step={step} /> : <Node node={nodes[0]} step={step} />}
            </li>
          );
        })}
      </ol>

      {diagram.rail ? (
        <p className="mt-8 flex items-start gap-3 rounded-xl border border-line bg-bg px-4 py-3 text-[15px] leading-snug text-fg">
          <Workflow aria-hidden="true" strokeWidth={1.5} className="mt-px h-5 w-5 shrink-0 text-accent-2" />
          <span>
            <span className="mr-2 text-xs font-medium uppercase tracking-[0.08em] text-muted">Supporting the flow</span>{' '}
            {diagram.rail}
          </span>
        </p>
      ) : null}
    </figure>
  );
}
