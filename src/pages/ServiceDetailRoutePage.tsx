import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  XCircle,
  Calculator,
  ChevronDown,
  ShieldCheck,
  Clock,
  Wrench,
} from 'lucide-react';
import { type DetailedService, DETAILED_CASE_STUDIES } from '../data/pagesData';
import { AmcSpotlight } from '../components/AmcSpotlight';
import { navigate, setPageMeta } from '../utils/router';
import { PlantItTopologySvg } from '../components/schematics/PlantItTopologySvg';
import { NetworkArchitectureSvg } from '../components/schematics/NetworkArchitectureSvg';
import { CctvCoverageMapSvg } from '../components/schematics/CctvCoverageMapSvg';
import { AmcLifecycleSvg } from '../components/schematics/AmcLifecycleSvg';
import { SoftwareIntegrationFlowSvg } from '../components/schematics/SoftwareIntegrationFlowSvg';
import { SlaResponseTimelineSvg } from '../components/schematics/SlaResponseTimelineSvg';
import { StructuredCablingLayoutSvg } from '../components/schematics/StructuredCablingLayoutSvg';
import { SecurityLayersSvg } from '../components/schematics/SecurityLayersSvg';

interface Props {
  service: DetailedService;
}

export const ServiceDetailRoutePage: React.FC<Props> = ({ service }) => {
  const [deviceCount, setDeviceCount] = useState(30);
  const [amcTier, setAmcTier] = useState<'comprehensive' | 'non-comprehensive'>(
    'comprehensive'
  );
  const [hoursWastedPerDay, setHoursWastedPerDay] = useState(4);
  const [staffCount, setStaffCount] = useState(3);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [proposalEmail, setProposalEmail] = useState('');
  const [proposalSent, setProposalSent] = useState(false);

  useEffect(() => {
    setPageMeta(
      `${service.name} | SilvassaTech Systems`,
      service.heroValueProp
    );
  }, [service]);

  const relatedCaseStudy = DETAILED_CASE_STUDIES.find(
    (c) => c.slug === service.caseStudySlug
  );

  const ratePerDevice = amcTier === 'comprehensive' ? 4800 : 2400;
  const estimatedAnnual = deviceCount * ratePerDevice;
  const annualDoubleEntryCost = hoursWastedPerDay * staffCount * 300 * 350;

  return (
    <div className="bg-[#F4F1EA]">
      {/* Hero */}
      <section className="border-b border-[#111111] py-16 px-6">
        <div className="max-w-[1280px] mx-auto crop-marks p-6 sm:p-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <span className="font-mono-label text-[#FF5A1F]">
                {service.eyebrow}
              </span>
              <span className="font-mono-label text-[#5A554F]">
                DNH INDUSTRIAL BELT · 2-HR SLA
              </span>
            </div>

            <h1 className="bp-h1 bp-reveal text-[#111111]">{service.h1}</h1>

            <p className="mt-5 text-[18px] text-[#5A554F] max-w-[68ch] leading-[1.65]">
              {service.heroValueProp}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="bp-btn-primary"
              >
                {service.ctaText}
              </button>
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="bp-btn-secondary"
              >
                ALL SERVICES
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto py-16 px-6 space-y-16">
        {/* Technical SLA & Spec Matrix */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
        >
          <div className="font-mono-label text-[#5A554F] mb-3">
            TABLE 1.0 — SERVICE LEVEL &amp; DEPLOYMENT SPECS
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-l border-[#111111]">
            <div className="border-r border-b border-[#111111] p-6 bg-[#F4F1EA]">
              <Clock className="w-5 h-5 text-[#FF5A1F] mb-3" />
              <div className="font-mono-label text-[#5A554F]">RESPONSE SLA</div>
              <div className="font-heading font-bold text-xl text-[#111111] mt-1">
                2-Hour On-Site / 15-Min Remote
              </div>
            </div>
            <div className="border-r border-b border-[#111111] p-6 bg-[#F4F1EA]">
              <ShieldCheck className="w-5 h-5 text-[#FF5A1F] mb-3" />
              <div className="font-mono-label text-[#5A554F]">TARGET PROFILE</div>
              <div className="font-heading font-bold text-base text-[#111111] mt-1">
                {service.whoItsFor}
              </div>
            </div>
            <div className="border-r border-b border-[#111111] p-6 bg-[#F4F1EA]">
              <Wrench className="w-5 h-5 text-[#FF5A1F] mb-3" />
              <div className="font-mono-label text-[#5A554F]">INDICATIVE PRICING</div>
              <div className="font-heading font-bold text-base text-[#111111] mt-1">
                {service.pricing}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Service-Specific Technical Schematic(s) */}
        <section className="space-y-8">
          {service.slug === 'it-infrastructure' && (
            <>
              <PlantItTopologySvg />
              <SecurityLayersSvg />
            </>
          )}
          {service.slug === 'networking' && (
            <>
              <NetworkArchitectureSvg />
              <StructuredCablingLayoutSvg />
            </>
          )}
          {service.slug === 'cctv-surveillance' && <CctvCoverageMapSvg />}
          {service.slug === 'software-development' && (
            <>
              <SoftwareIntegrationFlowSvg />
              <SecurityLayersSvg />
            </>
          )}
          {service.slug === 'amc' && (
            <>
              <SlaResponseTimelineSvg />
              <AmcLifecycleSvg />
            </>
          )}
        </section>

        {/* iiterate-style Software Engineering Sections (only on /services/software-development) */}
        {service.slug === 'software-development' && (
          <section className="space-y-16">
            {/* 1. Does this sound familiar? */}
            <div>
              <div className="font-mono-label text-[#FF5A1F] mb-2">
                DIAGNOSTIC · PAIN POINTS
              </div>
              <h2 className="bp-h2 text-[#111111] mb-6">
                DOES THIS SOUND FAMILIAR?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#111111]">
                {[
                  {
                    title: 'Double entry between floor & ERP',
                    desc: 'Supervisors write shift output on paper or Excel, then accounts re-type it into Tally or SAP.',
                  },
                  {
                    title: 'Weighbridge & dispatch delays',
                    desc: 'Manual slip entry at the gate slows down truck turnaround and causes billing mismatches.',
                  },
                  {
                    title: 'Legacy tools no one dares touch',
                    desc: 'Critical internal macros or old desktop apps run on one PC with zero documentation or backup.',
                  },
                ].map((pain, idx) => (
                  <div
                    key={pain.title}
                    className="border-r border-b border-[#111111] p-7 bg-[#F4F1EA]"
                  >
                    <div className="font-mono-label text-[#5A554F] mb-3">
                      ISSUE 0{idx + 1}
                    </div>
                    <h3 className="font-heading font-bold text-lg text-[#111111]">
                      {pain.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#5A554F] leading-relaxed">
                      {pain.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Which solutions fit these situations */}
            <div>
              <div className="font-mono-label text-[#5A554F] mb-2">
                ARCHITECTURE · 6 SOLUTION PATTERNS
              </div>
              <h2 className="bp-h2 text-[#111111] mb-6">
                WHICH SOLUTIONS FIT THESE SITUATIONS
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#111111]">
                {[
                  { title: 'Retiring legacy systems step by step', desc: 'Replace fragile Excel/Access sheets module by module without stopping shifts.' },
                  { title: 'Web applications & plant portals', desc: 'Role-based internal portals for QC, maintenance, and vendor management.' },
                  { title: 'Interfaces & automation', desc: 'Two-way APIs connecting weighbridges, SCADA/PLC, and Tally/SAP.' },
                  { title: 'Data-driven websites & portals', desc: 'Fast B2B websites and dealer portals synced with live inventory.' },
                  { title: 'Smart TV KPI dashboards', desc: 'Live shop-floor 55" TV displays showing shift targets vs. actuals.' },
                  { title: 'Internal supervisor apps', desc: 'Mobile-first entry for gate-pass, downtime logging, and approvals.' },
                ].map((sol, idx) => (
                  <div
                    key={sol.title}
                    className="bp-card !border-t-0 !border-l-0 border-r border-b border-[#111111] p-7"
                  >
                    <div className="font-mono-label text-[#FF5A1F] mb-2">
                      SOL. 0{idx + 1}
                    </div>
                    <h3 className="font-heading font-bold text-lg text-[#111111]">
                      {sol.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#5A554F] leading-relaxed">
                      {sol.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. What does double entry cost you each year? */}
            <div className="border border-[#111111] p-6 sm:p-10 bg-[#F4F1EA]">
              <div className="font-mono-label text-[#FF5A1F] mb-2">
                ROI CALCULATOR · MANUAL ENTRY COST
              </div>
              <h2 className="bp-h2 text-[#111111]">
                WHAT DOES DOUBLE ENTRY COST YOU EACH YEAR?
              </h2>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-5">
                  <div>
                    <label htmlFor="hrsWasted" className="block font-mono-label text-[#111111] mb-2">
                      HOURS SPENT ON MANUAL RE-ENTRY / DAY: <span className="text-[#FF5A1F]">{hoursWastedPerDay} HRS</span>
                    </label>
                    <input
                      id="hrsWasted"
                      type="range"
                      min={1}
                      max={12}
                      value={hoursWastedPerDay}
                      onChange={(e) => setHoursWastedPerDay(Number(e.target.value))}
                      className="w-full accent-[#FF5A1F]"
                    />
                  </div>
                  <div>
                    <label htmlFor="staffCnt" className="block font-mono-label text-[#111111] mb-2">
                      STAFF INVOLVED: <span className="text-[#FF5A1F]">{staffCount} PEOPLE</span>
                    </label>
                    <input
                      id="staffCnt"
                      type="range"
                      min={1}
                      max={15}
                      value={staffCount}
                      onChange={(e) => setStaffCount(Number(e.target.value))}
                      className="w-full accent-[#FF5A1F]"
                    />
                  </div>
                </div>
                <div className="bg-[#111111] text-[#F4F1EA] p-6 sm:p-8 border border-[#111111]">
                  <div className="font-mono-label text-[#FF5A1F]">
                    ESTIMATED ANNUAL PRODUCTIVITY LOSS
                  </div>
                  <div className="font-heading font-bold text-4xl sm:text-5xl mt-2">
                    ₹{annualDoubleEntryCost.toLocaleString('en-IN')}
                    <span className="text-sm font-normal text-[#D8D3C7] ml-2">/ YEAR</span>
                  </div>
                  <p className="text-xs text-[#D8D3C7] mt-3">
                    Calculated at 300 working days/year. Automating weighbridge &amp; ERP sync pays for itself in months.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* AMC Comparison Table + Calculator + Proposal Form (only on /services/amc) */}
        {service.slug === 'amc' && (
          <section className="space-y-12">
            <AmcSpotlight />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35 }}
              className="border border-[#111111] p-6 sm:p-10 bg-[#F4F1EA]"
            >
              <div className="flex items-center gap-2 font-mono-label text-[#5A554F] mb-2">
                <Calculator className="w-4 h-4 text-[#FF5A1F]" />
                <span>TABLE 2.2 — INDICATIVE AMC PRICING CALCULATOR</span>
              </div>
              <h2 className="bp-h2 text-[#111111]">
                ESTIMATE YOUR ANNUAL AMC BUDGET
              </h2>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="deviceRange"
                      className="block font-mono-label text-[#111111] mb-2"
                    >
                      DEVICE COUNT (PCS, LAPTOPS, SERVERS, PRINTERS):{' '}
                      <span className="text-[#FF5A1F] font-bold">
                        {deviceCount} UNITS
                      </span>
                    </label>
                    <input
                      id="deviceRange"
                      type="range"
                      min={10}
                      max={250}
                      step={5}
                      value={deviceCount}
                      onChange={(e) => setDeviceCount(Number(e.target.value))}
                      className="w-full accent-[#FF5A1F]"
                    />
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {(['comprehensive', 'non-comprehensive'] as const).map(
                      (tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setAmcTier(tier)}
                          className={`px-4 py-2.5 font-mono-label border border-[#111111] transition-colors ${
                            amcTier === tier
                              ? 'bg-[#111111] text-[#F4F1EA]'
                              : 'bg-[#F4F1EA] text-[#111111]'
                          }`}
                        >
                          {tier === 'comprehensive'
                            ? 'COMPREHENSIVE (₹4,800/YR)'
                            : 'NON-COMP (₹2,400/YR)'}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="bg-[#111111] text-[#F4F1EA] p-6 sm:p-8 border border-[#111111]">
                  <div className="font-mono-label text-[#FF5A1F]">
                    INDICATIVE ANNUAL ESTIMATE
                  </div>
                  <motion.div
                    key={estimatedAnnual}
                    initial={{ opacity: 0.4, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="font-heading font-bold text-4xl sm:text-5xl mt-2"
                  >
                    ₹{estimatedAnnual.toLocaleString('en-IN')}
                    <span className="text-sm font-normal text-[#D8D3C7] ml-2">
                      / YEAR
                    </span>
                  </motion.div>
                  <p className="text-xs text-[#D8D3C7] mt-3">
                    Includes quarterly preventive maintenance, 2-hr SLA, and
                    standby hardware. Final quote issued after free plant audit.
                  </p>
                </div>
              </div>

              {/* Downloadable Proposal Request */}
              <div className="mt-8 pt-6 border-t border-[#D8D3C7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="font-mono-label text-[#111111]">
                  REQUEST SAMPLE AMC PROPOSAL &amp; SLA SCHEDULE (PDF)
                </div>
                {proposalSent ? (
                  <span className="font-mono-label text-[#FF5A1F]">
                    ✓ SENT TO {proposalEmail.toUpperCase()}
                  </span>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (proposalEmail.trim()) setProposalSent(true);
                    }}
                    className="flex flex-wrap gap-2"
                  >
                    <input
                      type="email"
                      required
                      placeholder="plant.head@company.com"
                      value={proposalEmail}
                      onChange={(e) => setProposalEmail(e.target.value)}
                      className="px-3.5 py-2 border border-[#111111] bg-[#F4F1EA] text-sm"
                    />
                    <button type="submit" className="bp-btn-primary !py-2 !px-4">
                      SEND PDF
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </section>
        )}

        {/* Included & Excluded */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#111111]"
        >
          <div className="border-r border-b border-[#111111] p-8 bg-[#F4F1EA]">
            <div className="font-mono-label text-[#FF5A1F] mb-2">
              SCOPE — INCLUDED
            </div>
            <h2 className="font-heading font-bold text-2xl text-[#111111] mb-5">
              What&apos;s Included
            </h2>
            <ul className="space-y-3">
              {service.included.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] text-[#111111]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#FF5A1F] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-r border-b border-[#111111] p-8 bg-[#F4F1EA]">
            <div className="font-mono-label text-[#5A554F] mb-2">
              SCOPE — BOUNDARIES
            </div>
            <h2 className="font-heading font-bold text-2xl text-[#111111] mb-5">
              Clear Exclusions
            </h2>
            <ul className="space-y-3">
              {service.excluded.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] text-[#5A554F]"
                >
                  <XCircle className="w-4 h-4 text-[#5A554F] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* Service-Specific Technical Schematic(s) */}
        <section className="space-y-8">
          {service.slug === 'it-infrastructure' && (
            <>
              <PlantItTopologySvg />
              <SecurityLayersSvg />
            </>
          )}
          {service.slug === 'networking' && (
            <>
              <NetworkArchitectureSvg />
              <StructuredCablingLayoutSvg />
            </>
          )}
          {service.slug === 'cctv-surveillance' && <CctvCoverageMapSvg />}
          {service.slug === 'software-development' && (
            <>
              <SoftwareIntegrationFlowSvg />
              <SecurityLayersSvg />
            </>
          )}
          {service.slug === 'amc' && (
            <>
              <SlaResponseTimelineSvg />
              <AmcLifecycleSvg />
            </>
          )}
        </section>

        {/* Process */}
        <section>
          <div className="font-mono-label text-[#5A554F] mb-2">
            EXECUTION SEQUENCE
          </div>
          <h2 className="bp-h2 bp-reveal text-[#111111] mb-6">
            DELIVERY PROCESS
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#111111]">
            {service.process.map((p, idx) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.06 }}
                className="border-r border-b border-[#111111] p-6 bg-[#F4F1EA]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-label text-[#FF5A1F]">
                    STEP {p.step}
                  </span>
                  <span className="font-mono-label text-[#5A554F]">
                    {p.timeline}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-lg text-[#111111] mt-2">
                  {p.title}
                </h3>
                <p className="text-sm text-[#5A554F] mt-1.5 leading-relaxed">
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Brands */}
        <section>
          <div className="font-mono-label text-[#5A554F] mb-3">
            APPROVED OEM &amp; STACK
          </div>
          <div className="flex flex-wrap gap-3">
            {service.brands.map((b) => (
              <span
                key={b}
                className="px-4 py-2 border border-[#111111] bg-[#F4F1EA] font-mono-label text-[#111111]"
              >
                {b}
              </span>
            ))}
          </div>
        </section>

        {/* Relevant Case Study */}
        {relatedCaseStudy && (
          <section className="bg-[#111111] text-[#F4F1EA] crop-marks p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="font-mono-label text-[#FF5A1F]">
                VERIFIED DEPLOYMENT · {relatedCaseStudy.metric}
              </span>
              <h3 className="font-heading font-bold text-2xl mt-2">
                {relatedCaseStudy.title}
              </h3>
              <p className="text-sm text-[#D8D3C7] mt-1.5 max-w-[60ch]">
                {service.caseStudyTeaser}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate(`/case-studies/${relatedCaseStudy.slug}`)}
              className="bp-btn-primary shrink-0"
            >
              READ CASE STUDY &rarr;
            </button>
          </section>
        )}

        {/* FAQs */}
        <section>
          <div className="font-mono-label text-[#5A554F] mb-2">
            TECHNICAL CLARIFICATIONS
          </div>
          <h2 className="bp-h2 bp-reveal text-[#111111] mb-6">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <div className="border-t border-[#111111]">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="border-b border-x border-[#111111] bg-[#F4F1EA]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-heading font-bold text-[17px] text-[#111111]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#FF5A1F]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 text-[15px] text-[#5A554F] leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Bottom Conversion CTA Band */}
      <section className="bg-[#111111] text-[#F4F1EA] py-16 px-6 border-t border-[#111111]">
        <div className="max-w-[1280px] mx-auto crop-marks p-8 sm:p-12 text-center">
          <h2 className="bp-h2 bp-reveal text-[#F4F1EA] max-w-3xl mx-auto">
            {service.ctaBandHeadline}
          </h2>
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="bp-btn-primary"
            >
              {service.ctaText}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
