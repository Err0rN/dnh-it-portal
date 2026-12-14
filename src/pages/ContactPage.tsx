import React, { useEffect, useState } from 'react';
import {
  Phone,
  Mail,
  MessageSquare,
  Clock,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { setPageMeta } from '../utils/router';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('Silvassa / Amli');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Annual Maintenance Contract (AMC)');
  const [challenge, setChallenge] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setPageMeta(
      'Contact & Book Free Plant Audit | SilvassaTech Systems',
      'Book a free on-site IT audit in Silvassa, Dadra, Masat, or Vapi. 2-hour SLA response.'
    );
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    if (!name.trim() || !company.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-white py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#4A6572]">
          Contact &amp; Audit Booking
        </span>
        <h1 className="font-heading font-bold text-4xl sm:text-5xl text-[#0B1F33] mt-2">
          Book a Free On-Site Plant Audit
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#4A6572]">
          Our senior engineer will inspect your plant&apos;s IT, networking, and
          CCTV and deliver a fixed-cost proposal within 48 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-4">
          <a
            href="tel:+919825000000"
            className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 bg-[#F8FAFC]"
          >
            <Phone className="w-5 h-5 text-[#0B1F33]" />
            <div>
              <div className="font-heading font-bold text-sm text-[#0B1F33]">
                +91 98250 00000
              </div>
              <div className="text-xs text-[#4A6572]">2-Hour Plant SLA Desk</div>
            </div>
          </a>

          <a
            href="mailto:support@silvassatech.in"
            className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 bg-[#F8FAFC]"
          >
            <Mail className="w-5 h-5 text-[#0B1F33]" />
            <div>
              <div className="font-heading font-bold text-sm text-[#0B1F33]">
                support@silvassatech.in
              </div>
              <div className="text-xs text-[#4A6572]">Quotes &amp; RFQs</div>
            </div>
          </a>

          <a
            href="https://wa.me/919825000000"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 bg-[#F8FAFC]"
          >
            <MessageSquare className="w-5 h-5 text-[#0B1F33]" />
            <div>
              <div className="font-heading font-bold text-sm text-[#0B1F33]">
                WhatsApp Support Desk
              </div>
              <div className="text-xs text-[#4A6572]">Fastest response</div>
            </div>
          </a>

          <div className="p-4 rounded-xl border border-slate-200 bg-[#0B1F33] text-white">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#00C2FF] mb-1">
              <Clock className="w-4 h-4" />
              <span>Office Hours &amp; Response Commitment</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Mon–Sat: 9:00 AM – 7:30 PM (24x7 Priority SLA for Comprehensive AMC
              plants). All web inquiries answered within 2 business hours.
            </p>
          </div>

          <div className="rounded-xl overflow-hidden border border-slate-200 h-56">
            <iframe
              title="SilvassaTech Systems Amli Silvassa Location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=72.98%2C20.25%2C73.03%2C20.29&layer=mapnik"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-8">
          {submitted ? (
            <div className="py-12 text-center">
              <CheckCircle2 className="w-12 h-12 text-[#00D68F] mx-auto mb-3" />
              <h2 className="font-heading font-bold text-2xl text-[#0B1F33]">
                Audit Request Confirmed
              </h2>
              <p className="mt-2 text-sm text-[#4A6572]">
                Thank you, {name}. Our DNH engineering desk will reach out to{' '}
                {company} within 2 business hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-sm font-semibold text-[#0B1F33] mb-1">
                    Your Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="c-company" className="block text-sm font-semibold text-[#0B1F33] mb-1">
                    Plant / Company Name *
                  </label>
                  <input
                    id="c-company"
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-phone" className="block text-sm font-semibold text-[#0B1F33] mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-sm font-semibold text-[#0B1F33] mb-1">
                    Work Email
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-loc" className="block text-sm font-semibold text-[#0B1F33] mb-1">
                    Plant Location
                  </label>
                  <select
                    id="c-loc"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                  >
                    <option>Silvassa / Amli</option>
                    <option>Masat</option>
                    <option>Dadra</option>
                    <option>Khanvel / Rakholi</option>
                    <option>Vapi GIDC</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="c-srv" className="block text-sm font-semibold text-[#0B1F33] mb-1">
                    Service Interest
                  </label>
                  <select
                    id="c-srv"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                  >
                    <option>Annual Maintenance Contract (AMC)</option>
                    <option>IT Infrastructure &amp; Hardware</option>
                    <option>Networking &amp; Structured Cabling</option>
                    <option>CCTV &amp; Surveillance</option>
                    <option>Custom Software Development</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="c-msg" className="block text-sm font-semibold text-[#0B1F33] mb-1">
                  Primary IT Challenge
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  value={challenge}
                  onChange={(e) => setChallenge(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-semibold text-base bg-[#00C2FF] text-[#0B1F33] hover:bg-[#33CEFF]"
              >
                Book a Free Plant Audit
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
