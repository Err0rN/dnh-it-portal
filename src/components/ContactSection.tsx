import React, { useState } from 'react';
import { Phone, MessageSquare, CheckCircle2, ArrowRight } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [plantName, setPlantName] = useState('');
  const [location, setLocation] = useState('Silvassa / Amli');
  const [challenge, setChallenge] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!plantName.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#4A6572]">
            Book a Free Plant Audit
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#0B1F33] mt-2">
            Schedule Your On-Site IT Assessment
          </h2>
          <p className="mt-3 text-base text-[#4A6572] leading-relaxed">
            Our senior engineer will inspect your network, servers, CCTV, and
            workstations and deliver a clear BOM &amp; AMC proposal within 48 hours.
          </p>

          <div className="mt-8 space-y-3">
            <a
              href="tel:+919825000000"
              className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#0B1F33] transition-colors"
            >
              <Phone className="w-5 h-5 text-[#0B1F33]" />
              <div>
                <div className="font-heading font-bold text-sm text-[#0B1F33]">
                  Call Direct: +91 98250 00000
                </div>
                <div className="text-xs text-[#4A6572]">
                  2-Hour On-Site SLA Desk (Silvassa &amp; DNH)
                </div>
              </div>
            </a>

            <a
              href="https://wa.me/919825000000"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#00C2FF] transition-colors"
            >
              <MessageSquare className="w-5 h-5 text-[#0B1F33]" />
              <div>
                <div className="font-heading font-bold text-sm text-[#0B1F33]">
                  WhatsApp Support Desk
                </div>
                <div className="text-xs text-[#4A6572]">
                  Instant quote &amp; AMC inquiry
                </div>
              </div>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
              <h3 className="font-heading font-bold text-2xl text-[#0B1F33]">
                Audit Request Received
              </h3>
              <p className="mt-2 text-sm text-[#4A6572] max-w-md mx-auto">
                Thank you. Our DNH engineering desk will contact{' '}
                <span className="font-semibold text-[#0B1F33]">{plantName}</span>{' '}
                shortly to confirm your on-site audit slot.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setPlantName('');
                  setChallenge('');
                }}
                className="mt-6 text-sm font-semibold text-[#0B1F33] underline"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="plantName"
                  className="block text-sm font-semibold text-[#0B1F33] mb-1.5"
                >
                  Plant / Company Name *
                </label>
                <input
                  id="plantName"
                  type="text"
                  required
                  value={plantName}
                  onChange={(e) => setPlantName(e.target.value)}
                  placeholder="e.g., Apex Polyfilms Pvt. Ltd."
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 text-sm text-[#0B1F33] bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="plantLocation"
                  className="block text-sm font-semibold text-[#0B1F33] mb-1.5"
                >
                  Industrial Estate / Location
                </label>
                <select
                  id="plantLocation"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 text-sm text-[#0B1F33] bg-white"
                >
                  <option value="Silvassa / Amli">Silvassa / Amli</option>
                  <option value="Dadra">Dadra</option>
                  <option value="Masat">Masat</option>
                  <option value="Khanvel / Rakholi">Khanvel / Rakholi</option>
                  <option value="Vapi GIDC">Vapi GIDC</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="primaryChallenge"
                  className="block text-sm font-semibold text-[#0B1F33] mb-1.5"
                >
                  Primary IT Challenge
                </label>
                <textarea
                  id="primaryChallenge"
                  rows={3}
                  value={challenge}
                  onChange={(e) => setChallenge(e.target.value)}
                  placeholder="e.g., Need Comprehensive AMC for 35 PCs, warehouse Wi-Fi, or CCTV upgrade"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 text-sm text-[#0B1F33] bg-white"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-semibold text-base bg-[#00C2FF] text-[#0B1F33] hover:bg-[#33CEFF] transition-colors"
              >
                Book Free Plant Audit
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
