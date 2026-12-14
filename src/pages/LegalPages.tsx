import React, { useEffect } from 'react';
import { setPageMeta } from '../utils/router';

export const PrivacyPolicyPage: React.FC = () => {
  useEffect(() => {
    setPageMeta(
      'Privacy Policy (DPDP Act Compliant) | SilvassaTech Systems',
      'Digital Personal Data Protection (DPDP) Act 2023 compliant privacy policy for SilvassaTech Systems.'
    );
  }, []);

  return (
    <div className="bg-[#F4F1EA] py-16 px-6 max-w-4xl mx-auto space-y-6 text-[16px] text-[#5A554F] leading-[1.65]">
      <div className="font-mono-label text-[#FF5A1F]">LEGAL · DPDP ACT 2023</div>
      <h1 className="bp-h1 bp-reveal text-[#111111]">PRIVACY POLICY</h1>
      <p>
        SilvassaTech Systems (&ldquo;we&rdquo;, &ldquo;our&rdquo;) respects your
        privacy and processes business contact data in accordance with the
        Digital Personal Data Protection (DPDP) Act, 2023 (India).
      </p>
      <h2 className="font-heading font-bold text-xl text-[#111111]">
        1. Data We Collect
      </h2>
      <p>
        When you submit an audit or AMC quote request, we collect your name,
        company/plant name, industrial estate location, phone number, work email,
        and IT requirement details solely to respond to your inquiry.
      </p>
      <h2 className="font-heading font-bold text-xl text-[#111111]">
        2. Data Retention &amp; Rights
      </h2>
      <p>
        We do not sell or share your contact details with third-party marketers.
        You may request correction or deletion of your data at any time by
        emailing support@silvassatech.in.
      </p>
    </div>
  );
};

export const TermsPage: React.FC = () => {
  useEffect(() => {
    setPageMeta(
      'Terms of Service | SilvassaTech Systems',
      'Terms of service for SilvassaTech Systems IT infrastructure, software, and AMC engagements.'
    );
  }, []);

  return (
    <div className="bg-[#F4F1EA] py-16 px-6 max-w-4xl mx-auto space-y-6 text-[16px] text-[#5A554F] leading-[1.65]">
      <div className="font-mono-label text-[#FF5A1F]">LEGAL · TERMS</div>
      <h1 className="bp-h1 bp-reveal text-[#111111]">TERMS OF SERVICE</h1>
      <p>
        All IT infrastructure, AMC, networking, CCTV, and software development
        engagements with SilvassaTech Systems are governed by the signed
        Statement of Work (SOW) and SLA schedule.
      </p>
      <h2 className="font-heading font-bold text-xl text-[#111111]">
        1. SLA &amp; Indicative Pricing
      </h2>
      <p>
        Indicative pricing displayed on this website is for budgeting purposes.
        Final commercial terms are issued following an on-site plant audit.
      </p>
    </div>
  );
};
