"use client";

import React from "react";
import Icon from "@/components/ui/Icon";
import Link from "next/link";
import FooterBadges from "./FooterBadges";
import { TextHoverEffect } from "@/components/ui/TextHoverEffect";
import { site } from "@/lib/site";

export default function Footer() {
  const handleScrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const startPosition =
      window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    if (startPosition === 0) return;

    const duration = Math.min(950, Math.max(480, Math.sqrt(startPosition) * 14));
    let startTime: number | null = null;

    const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

    const step = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = easeOutQuart(progress);

      window.scrollTo({ top: Math.round(startPosition * (1 - ease)), behavior: "auto" });

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  };

  return (
    <footer className="ft-exact">
      {/* Interactive cursor-following spotlight "SUFFIX IT" stroke watermark */}
      <div className="ft-watermark-wrap" aria-hidden="true">
        <TextHoverEffect text="SUFFIX IT" />
      </div>

      <div className="w ft-container">
        <div className="ft-main-grid">
          {/* Column 1: Brand & Contact Info */}
          <div className="ft-col ft-col-brand">
            <Link href="/" className="ft-brand-header">
              <img
                src="/assets/img/Suffix-Logo-Dark.png"
                alt="Suffix IT ultimate solutions"
                width={170}
                height={62}
                className="ft-logo-dark"
                style={{ objectFit: "contain", height: "auto", maxWidth: "170px" }}
              />
            </Link>

            <p className="ft-brand-text !mb-4">
              Enterprise software, cloud infrastructure, and connected technology solutions built around your business operations since 2017.
            </p>

            <div className="ft-contact-list !gap-2.5 !mb-4">
              <div className="ft-contact-row">
                <div className="ft-icon-box">
                  <Icon name="map-pin" size={16} />
                </div>
                <div className="ft-contact-text !text-xs">
                  Cha-70,70/A, Rupayan Millennium Square (9A), Progoti Sharoni, North Badda, Gulshan, Dhaka-1212.
                </div>
              </div>

              <div className="ft-contact-row !items-center">
                <div className="ft-icon-box">
                  <Icon name="mail" size={15} />
                </div>
                <a href={`mailto:${site.email}`} className="ft-contact-link !text-xs">
                  {site.email}
                </a>
              </div>

              <div className="ft-contact-row !items-center">
                <div className="ft-icon-box">
                  <Icon name="phone" size={15} />
                </div>
                <a href={site.phoneHref} className="ft-contact-link !text-xs">
                  {site.phone}
                </a>
              </div>
            </div>

            <div className="ft-social-row">
              <a
                href="https://www.facebook.com/suffixworld/"
                target="_blank"
                rel="noopener noreferrer"
                className="ft-social-sq"
                aria-label="Facebook"
              >
                <Icon name="facebook" size={17} />
              </a>
              <a
                href="https://www.linkedin.com/company/suffix-it-limited/mycompany/"
                target="_blank"
                rel="noopener noreferrer"
                className="ft-social-sq"
                aria-label="LinkedIn"
              >
                <Icon name="linkedin" size={17} />
              </a>
            </div>
          </div>

          {/* Column 2: Products */}
          <div className="ft-col ft-col-links">
            <h4 className="ft-title">PRODUCTS</h4>
            <ul className="ft-quick-links">
              <li><Link href="/products/rupantar-erp">Rupantar ERP</Link></li>
              <li><Link href="/products/rupantar-hcm">HCM &amp; Payroll</Link></li>
              <li><Link href="/products/field-force">Field Force</Link></li>
              <li><Link href="/products/odms">Order &amp; Distributor</Link></li>
              <li><Link href="/products/smart-pos">Smart POS &amp; Billing</Link></li>
              <li><Link href="/products/bulk-sms-meeting">Bulk SMS &amp; WebRTC</Link></li>
              <li><Link href="/products/call-center-software">EzyComm Call Center</Link></li>
              <li><Link href="/services/video-conferencing">Video Conferencing</Link></li>
              <li className="pt-0.5">
                <Link href="/products" className="!text-sky-300 hover:!text-white !font-semibold inline-flex items-center gap-1 whitespace-nowrap">
                  View more products <span aria-hidden="true">&rarr;</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: AI Products & IoT Solution */}
          <div className="ft-col ft-col-links">
            <h4 className="ft-title">AI PRODUCTS</h4>
            <ul className="ft-quick-links">
              <li><Link href="/contact-sales?solution=ai-chatbot">AI Chatbot &amp; Virtual Assistant</Link></li>
              <li><Link href="/contact-sales?solution=ai-bi">AI Business Intelligence (AI BI)</Link></li>
              <li className="pt-0.5">
                <Link href="/#ai-solutions" className="!text-sky-300 hover:!text-white !font-semibold inline-flex items-center gap-1 whitespace-nowrap">
                  View more AI products <span aria-hidden="true">&rarr;</span>
                </Link>
              </li>
            </ul>
            <h4 className="ft-title mt-4">IOT SOLUTION</h4>
            <ul className="ft-quick-links">
              <li><Link href="/products/transformer-monitoring">Smart Transformer Monitoring</Link></li>
              <li><Link href="/services/industrial-energy-monitoring">Industrial Energy Monitoring</Link></li>
              <li className="pt-0.5">
                <Link href="/services/iot-solutions" className="!text-sky-300 hover:!text-white !font-semibold inline-flex items-center gap-1 whitespace-nowrap">
                  View more IoT services <span aria-hidden="true">&rarr;</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Services */}
          <div className="ft-col ft-col-links">
            <h4 className="ft-title">SERVICES</h4>
            <ul className="ft-quick-links">
              <li><Link href="/services/custom-software">Custom Software</Link></li>
              <li><Link href="/services/mobile-apps">Mobile App Dev</Link></li>
              <li><Link href="/services/it-infrastructure">IT Infrastructure</Link></li>
              <li><Link href="/services/storage-backup">Storage &amp; Backup</Link></li>
              <li><Link href="/services/system-integration">System Integration</Link></li>
              <li><Link href="/services/dedicated-teams">BPO &amp; Staffing</Link></li>
              <li><Link href="/services/bulk-sms">Bulk SMS &amp; WebRTC Services</Link></li>
              <li><Link href="/services/call-center-services">Call Center &amp; Voice Services</Link></li>
              <li className="pt-0.5">
                <Link href="/services" className="!text-sky-300 hover:!text-white !font-semibold inline-flex items-center gap-1 whitespace-nowrap">
                  View more services <span aria-hidden="true">&rarr;</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Company */}
          <div className="ft-col ft-col-links">
            <h4 className="ft-title">COMPANY</h4>
            <ul className="ft-quick-links">
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/#products">All Products</Link></li>
              <li><Link href="/#services">All Services</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/career">Career</Link></li>
              <li><Link href="/contact">Book A Demo</Link></li>
            </ul>
          </div>

          {/* Column 5: Certifications, Memberships & Partnerships */}
          <div className="ft-col ft-col-badges">
            <FooterBadges />
          </div>
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="ft-bottom-bar">
          <p className="ft-copyright">
            &copy; 2026 All Rights Reserved by{" "}
            <Link href="/" className="ft-cr-link">
              Suffix IT Limited
            </Link>
          </p>
        </div>
      </div>

      {/* Back to top aligned 20px from bottom & 10px left of fixed Book A Demo */}
      <button
        type="button"
        onClick={handleScrollToTop}
        className="ft-scroll-top cursor-pointer outline-none"
        aria-label="Back to top"
      >
        <Icon name="arrow-up" size={16} />
        <span>Back to top</span>
      </button>
    </footer>
  );
}
