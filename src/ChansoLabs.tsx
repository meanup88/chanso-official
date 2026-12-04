import { Clock3, FileSearch, Network, ShieldCheck } from 'lucide-react';
import { Heading, PageIntro } from './components';

export function AdminEntry({ base, computegrid }: { base: string; computegrid: boolean }) {
  return <>
    <PageIntro label="Restricted access" title={computegrid ? 'ComputeGrid administration' : 'CHANSO administration'}>Administration is unavailable on this website. Use the installed CHANSO AI workspace and its founder verification to access authorized diagnostics.</PageIntro>
    <section className="wrap content-section" aria-label="Related pages">
      <a className="button button-secondary" href={base + (computegrid ? 'computegrid/' : 'admin/computegrid/')}>
        {computegrid ? 'View the public ComputeGrid report' : 'ComputeGrid administration'}
      </a>
    </section>
  </>;
}

export function ChansoAI({ base }: { base: string }) {
  return <>
    <PageIntro label="CHANSO AI Labs" title="CHANSO AI">A local-first assistant in development for research, writing and project work.</PageIntro>
    <section className="wrap content-section" aria-label="Assistant capabilities">
      <div className="three-col">
        <article className="panel"><FileSearch className="panel-icon" aria-hidden="true" /><h2>Work with documents</h2><p>Review supported local files, ask questions and extract information inside the workspace.</p></article>
        <article className="panel"><Clock3 className="panel-icon" aria-hidden="true" /><h2>Use verified results</h2><p>Dedicated tools handle calculations and current-time requests. Research responses can include citations.</p></article>
        <article className="panel"><ShieldCheck className="panel-icon" aria-hidden="true" /><h2>Control access</h2><p>Manage approved memories by project. The authority engine checks what tools may do before they run.</p></article>
      </div>
      <section className="panel ancillary"><Heading title="Compute research" /><p>ComputeGrid is CHANSO’s separate CPU research environment for measuring neural training and testing cloud shutdown controls.</p><a className="text-link" href={base + 'computegrid/'}>View the latest qualification</a></section>
    </section>
  </>;
}

export function ComputeGrid({ base }: { base: string }) {
  return <>
    <PageIntro label="CHANSO AI Labs" title="CHANSO ComputeGrid">A CPU research project testing reproducible training and controlled use of cloud compute.</PageIntro>
    <section className="wrap content-section" aria-labelledby="qualification">
      <div className="panel">
        <Network className="panel-icon" aria-hidden="true" />
        <h2 id="qualification">GCI-CNI-001-R1 qualification</h2>
        <p>4 December 2026 · Partial · Checkpoint <code>6dcda01</code></p>
        <p>Independent shutdown checks and both guest timers passed. A Windows secure-copy argument error prevented the experiment from reaching distributed training. Both nodes were independently confirmed stopped at the close of the run.</p>
      </div>
      <div className="three-col ancillary">
        <article className="panel"><h2>101.14 seconds</h2><p>AWS startup request through verified stop.</p></article>
        <article className="panel"><h2>135.71 seconds</h2><p>Google Cloud startup request through verified stop.</p></article>
        <article className="panel"><h2>US$0.00976037</h2><p>Estimated trial credits used. Out-of-pocket expenditure was ₹0.</p></article>
      </div>
      <section className="panel ancillary"><Heading title="Local CNI reference" /><p>The Windows reference scored 66.85% held-out accuracy and 0.6709 macro F1. It detected 13 of 24 prohibited-action cases, and deterministic policy checks passed 24 of 24.</p><p>The run produced no cloud-trained candidate or measured distributed speedup. A future qualification must verify the corrected transfer before training can start.</p><a className="text-link" href={base + 'ai/'}>Explore CHANSO AI</a></section>
    </section>
  </>;
}
