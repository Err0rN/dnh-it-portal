import React, { useEffect, useState } from 'react';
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
    <div className="bg-[#F4F1EA] py-16 px-6 max-w-[1280px] mx-auto">
      <div className="mb-12">
        <span className="font-mono-label text-[#FF5A1F]">
          REF: AUDIT-BOOKING
        </span>
        <h1 className="bp-h1 bp-reveal text-[#111111] mt-2">
          BOOK A FREE PLANT AUDIT
        </h1>
        <p className="mt-4 text-[17px] text-[#5A554F] max-w-[68ch]">
          Our senior engineer will inspect your plant&apos;s IT, networking, and
          CCTV and deliver a fixed-cost proposal within 48 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-4">
          <a
            href="tel:+918709242641"
            className="block p-5 border border-[#111111] bg-[#F4F1EA] hover:bg-[#111111] hover:text-[#F4F1EA] transition-colors"
          >
            <div className="font-mono-label text-[#FF5A1F]">DIRECT PHONE</div>
            <div className="font-heading font-bold text-lg mt-1">
              +91 87092 42641
            </div>
            <div className="font-mono-label mt-1 opacity-80">
              ND COMPLEX, KHANVEL, DNH &amp; DD
            </div>
          </a>

          <a
            href="mailto:sachininfotech02@gmail.com"
            className="block p-5 border border-[#111111] bg-[#F4F1EA] hover:bg-[#111111] hover:text-[#F4F1EA] transition-colors"
          >
            <div className="font-mono-label text-[#FF5A1F]">EMAIL</div>
            <div className="font-heading font-bold text-lg mt-1">
              sachininfotech02@gmail.com
            </div>
          </a>

          <a
            href="https://wa.me/916356001192"
            target="_blank"
            rel="noreferrer"
            className="block p-5 border border-[#111111] bg-[#F4F1EA] hover:bg-[#111111] hover:text-[#F4F1EA] transition-colors"
          >
            <div className="font-mono-label text-[#FF5A1F]">WHATSAPP DESK</div>
            <div className="font-heading font-bold text-lg mt-1">
              +91 63560 01192 &rarr;
            </div>
          </a>

          <div className="p-5 bg-[#111111] text-[#F4F1EA] border border-[#111111]">
            <div className="font-mono-label text-[#FF5A1F] mb-1">
              RESPONSE COMMITMENT
            </div>
            <p className="text-xs text-[#D8D3C7] leading-relaxed">
              MON–SAT: 9:00 AM – 7:30 PM (24×7 PRIORITY SLA FOR COMPREHENSIVE AMC
              PLANTS). ALL INQUIRIES ANSWERED WITHIN 2 BUSINESS HOURS.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 border border-[#111111] bg-[#F4F1EA] p-6 sm:p-8">
          {submitted ? (
            <div className="py-12 text-center">
              <div className="font-mono-label text-[#FF5A1F] mb-2">
                ✓ CONFIRMED
              </div>
              <h2 className="bp-h2 text-[#111111]">AUDIT REQUEST RECEIVED</h2>
              <p className="mt-3 text-[16px] text-[#5A554F]">
                Thank you, {name}. Our DNH engineering desk will reach out to{' '}
                {company} within 2 business hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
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
                  <label htmlFor="c-name" className="block font-mono-label text-[#111111] mb-1.5">
                    YOUR NAME *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3.5 border border-[#111111] bg-[#F4F1EA] text-[16px]"
                  />
                </div>
                <div>
                  <label htmlFor="c-company" className="block font-mono-label text-[#111111] mb-1.5">
                    PLANT / COMPANY NAME *
                  </label>
                  <input
                    id="c-company"
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full px-4 py-3.5 border border-[#111111] bg-[#F4F1EA] text-[16px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-phone" className="block font-mono-label text-[#111111] mb-1.5">
                    PHONE / WHATSAPP *
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3.5 border border-[#111111] bg-[#F4F1EA] text-[16px]"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block font-mono-label text-[#111111] mb-1.5">
                    WORK EMAIL
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3.5 border border-[#111111] bg-[#F4F1EA] text-[16px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-loc" className="block font-mono-label text-[#111111] mb-1.5">
                    PLANT LOCATION
                  </label>
                  <select
                    id="c-loc"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-4 py-3.5 border border-[#111111] bg-[#F4F1EA] text-[16px]"
                  >
                    <option>Silvassa / Amli</option>
                    <option>Masat</option>
                    <option>Dadra</option>
                    <option>Khanvel / Rakholi</option>
                    <option>Vapi GIDC</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="c-srv" className="block font-mono-label text-[#111111] mb-1.5">
                    SERVICE INTEREST
                  </label>
                  <select
                    id="c-srv"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3.5 border border-[#111111] bg-[#F4F1EA] text-[16px]"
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
                <label htmlFor="c-msg" className="block font-mono-label text-[#111111] mb-1.5">
                  PRIMARY IT CHALLENGE
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  value={challenge}
                  onChange={(e) => setChallenge(e.target.value)}
                  className="w-full px-4 py-3.5 border border-[#111111] bg-[#F4F1EA] text-[16px]"
                />
              </div>

              <button type="submit" className="bp-btn-primary w-full">
                BOOK A FREE PLANT AUDIT
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
