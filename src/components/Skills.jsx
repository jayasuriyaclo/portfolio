import React from 'react';
import { Cpu, LayoutGrid, ShieldCheck, Cloud } from 'lucide-react';
import PopUp from './PopUp';

// ── Data ──────────────────────────────────────────────

// note: shown only where my knowledge is still basic
const skillGroups = [
  {
    id: 1,
    category: 'Microsoft 365',
    Icon: LayoutGrid,
    skills: [
      { name: 'Exchange Online' },
      { name: 'Teams' },
      { name: 'SharePoint Online' },
      { name: 'OneDrive' },
      { name: 'M365 Admin Center' },
      { name: 'Mailbox & Tenant Migration' },
    ],
  },
  {
    id: 2,
    category: 'Identity & Access',
    Icon: ShieldCheck,
    skills: [
      { name: 'Microsoft Entra ID' },
      { name: 'MFA' },
      { name: 'Entra Connect Sync' },
      { name: 'Conditional Access', note: 'Basic' },
      { name: 'SSO & SAML 2.0', note: 'Concepts' },
      { name: 'Active Directory', note: 'Working knowledge' },
    ],
  },
  {
    id: 3,
    category: 'Azure & Security',
    Icon: Cloud,
    skills: [
      { name: 'Azure Virtual Machines' },
      { name: 'Azure Backup' },
      { name: 'Defender for Office 365' },
      { name: 'Azure Virtual Desktop', note: 'Basic' },
      { name: 'Microsoft Sentinel', note: 'Basic' },
      { name: 'PowerShell', note: 'Basic' },
    ],
  },
];

// ── Sub-components ─────────────────────────────────────

const SkillRow = ({ name, note }) => (
  <div className="flex min-h-[46px] items-center justify-between gap-3 py-2.5 border-b border-[var(--card-border)] last:border-0">
    <span className="text-[13.5px] font-bold text-white/70">{name}</span>
    {note && <span className="shrink-0 text-[12px] font-medium text-white/50">{note}</span>}
  </div>
);

const SkillGroupCard = ({ category, Icon, skills }) => (
  <div className="group rounded-none border border-[var(--card-border)] bg-[var(--card-bg)] p-6 shadow-[var(--shadow-md)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_36px_var(--accent-glow)] hover:border-[var(--accent-1)]">
    <div className="mb-5 flex items-center gap-3">
      <span
        className="flex h-10 w-10 items-center justify-center rounded-none text-white shadow-sm"
        style={{ background: 'var(--accent-grad)' }}
      >
        <Icon size={17} />
      </span>
      <h3 className="text-[17px] font-bold text-white">
        {category}
      </h3>
    </div>
    <div>
      {skills.map(({ name, note }) => (
        <SkillRow key={name} name={name} note={note} />
      ))}
    </div>
  </div>
);

// ── Main Component ─────────────────────────────────────

const Skills = () => {
  return (
    <section id="skills" className="relative scroll-mt-20 md:scroll-mt-28 py-24 px-5 sm:px-6 md:px-10 lg:px-14" style={{ background: 'var(--color-bg)' }}>
      {/* Subtle divider */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--card-border)] to-transparent" />

      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-14 flex flex-col items-center text-center">
          <div className="section-label mx-auto w-fit">
            <Cpu size={12} />
            Technical Skills
          </div>
          <h2 className="text-4xl font-black tracking-[-0.03em] text-white sm:text-5xl" style={{ fontFamily: 'var(--font-head)' }}>
            What I Work With
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-[16px] leading-[1.8] text-white/50 text-center">
            The Microsoft 365, identity and Azure tools I support, with a note where my knowledge is still basic.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-6 md:grid-cols-3 relative z-10">
          {skillGroups.map((group, index) => (
            <PopUp key={group.id} delay={index * 150}>
              <SkillGroupCard {...group} />
            </PopUp>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
