'use client';

import { ArrowRight, ArrowUpRight, ClipboardCheck, Eye, FileText, Flag, LayoutDashboard, ListChecks, MessageSquare, Play, Settings2, ShieldCheck, Workflow } from 'lucide-react';
import { useLocalize } from '@/i18n/LocaleProvider';
import CurrentProductScreen from './CurrentProductScreen';
import './pitch.css';

const modules = [
  { name: 'UObjective', title: 'Business Mission Management', copy: 'Set business objectives and connect them to owners, plans, and outcomes.', icon: Flag },
  { name: 'UEngine', title: 'Workflow Execution', copy: 'Run approved workflows and track progress, exceptions, and handoffs.', icon: Workflow },
  { name: 'UPingMe', title: 'Work Notifications', copy: 'Send reminders, escalations, and conversations to the people responsible for the work.', icon: MessageSquare },
  { name: 'UDo', title: 'Smart Task Management', copy: 'Give people a clear place to receive, complete, and track assigned tasks.', icon: ListChecks },
  { name: 'URecords', title: 'Digital Records', copy: 'Keep completed forms, decisions, and workflow evidence together.', icon: FileText },
  { name: 'UForms', title: 'Digital Forms', copy: 'Capture structured information and use it to start or advance a workflow.', icon: ClipboardCheck },
  { name: 'UApprove', title: 'Approval Workflow Automation', copy: 'Automate hierarchy-based approvals for faster, transparent, and accountable decisions.', icon: ShieldCheck },
  { name: 'UDashView', title: 'Business Visibility', copy: 'See priorities, tasks, approvals, and workflow progress in one workspace.', icon: LayoutDashboard },
] as const;

export function PitchHero() {
  const localize = useLocalize();
  return localize(
    <section className="pitch-hero section-wrap" id="top" aria-labelledby="pitch-title">
      <div className="pitch-hero-copy">
        <p className="eyebrow">Business execution, coordinated.</p>
        <h1 id="pitch-title">UCXO.ai™ — A Holistic Business Management Software</h1>
        <p className="pitch-one-liner">One Intelligent Platform. Smarter Workflows. Better Business Performance.</p>
        <div className="pitch-actions">
          <a className="button primary" href="/book-a-demo/">Book a Demo <ArrowRight size={17}/></a>
          <a className="button pitch-secondary" href="/how-it-works/#explainer"><Play size={17}/> Watch the workflow explainer</a>
        </div>
        <ul className="pitch-promises">
          <li><Eye size={18} aria-hidden="true"/><span>See every task, approval and record in one place</span></li>
          <li><Settings2 size={18} aria-hidden="true"/><span>Route approvals to the right person</span></li>
          <li><Workflow size={18} aria-hidden="true"/><span>Connect forms, records and workflows</span></li>
        </ul>
      </div>
      <div className="pitch-hero-visual" aria-hidden="true">
        <div className="pitch-hero-frame"><CurrentProductScreen screen="udashview" alt="" active theme="light"/></div>
      </div>
    </section>
  );
}

export function ModuleGrid() {
  const localize = useLocalize();
  return localize(
    <section className="pitch-modules section-wrap" id="modules" aria-labelledby="pitch-modules-title">
      <h2 id="pitch-modules-title">The 8 modules of UCXO.ai™</h2>
      <div className="pitch-module-grid">
        {modules.map(({name,title,copy,icon:Icon}) => (
          <article className="pitch-module" key={name}>
            <Icon size={21} aria-hidden="true"/>
            <h3>{name}</h3><p className="pitch-module-title">{title}</p><p>{copy}</p>
          </article>
        ))}
      </div>
      <p className="pitch-modules-note">Plus UTraining, Work Planner, Engine Planner and the Masters for setup.</p>
    </section>
  );
}

export function IndustryExamples() {
  const localize = useLocalize();
  return localize(
    <div className="pitch-industries" id="industries" aria-labelledby="pitch-industries-title">
      <h3 id="pitch-industries-title">Workflows by industry</h3>
      <div className="pitch-industry-grid">
        <article className="pitch-module"><span className="eyebrow">Pharma and medical devices</span><h3>SOP revision and training</h3><p>Route revised procedures for approval, then assign training and keep the completion evidence.</p></article>
        <article className="pitch-module"><span className="eyebrow">Manufacturing</span><h3>Production planning</h3><p>Connect readiness checks, work assignments, and production handoffs.</p></article>
        <article className="pitch-module"><span className="eyebrow">Purchasing and quality</span><h3>Purchase and quality approvals</h3><p>Send requests to the right approver with the records they need to decide.</p></article>
      </div>
    </div>
  );
}

export function ERPSection() {
  const localize = useLocalize();
  return localize(
    <section className="pitch-erp section-wrap" id="erp" aria-labelledby="pitch-erp-title">
      <div><p className="eyebrow">ERP users and implementation partners</p><h2 id="pitch-erp-title">Works alongside SAP and Oracle</h2></div>
      <div>
        <p>Keep SAP or Oracle for your system of record. Use UCXO.ai™ to coordinate the forms, tasks, approvals, and handoffs around it. We can discuss the integration points your workflow needs.</p>
        <a className="text-action" href="https://ubossai.com/partners">Become a partner <ArrowUpRight size={16}/></a>
      </div>
    </section>
  );
}
