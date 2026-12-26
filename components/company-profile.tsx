"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowLeft,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Printer,
  Send,
} from "lucide-react";
import { workProjects } from "@/data/work-projects";
import { SITE_URL } from "@/lib/seo";
import "./company-profile.css";

const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(
  /[^\d]/g,
  "",
);

const SUPPORT_PILLARS = [
  {
    num: "01",
    title: "Direct Priority Support",
    detail:
      "Fast founder-level help during peak business hours — never trapped in slow ticket queues.",
  },
  {
    num: "02",
    title: "Hands-On Staff Training",
    detail:
      "We train cashiers, floor managers, clerks, and accountants step by step until confident.",
  },
  {
    num: "03",
    title: "Safe Data Migration",
    detail:
      "Your existing catalog, balances, branches, and customer records imported cleanly.",
  },
  {
    num: "04",
    title: "Offline-First Reliability",
    detail:
      "Counters and gates keep running smoothly through branch Wi-Fi or power interruptions.",
  },
  {
    num: "05",
    title: "Grows With Your Branches",
    detail:
      "Add stores, tax rules, or custom reports anytime without starting over from scratch.",
  },
];

const ROLLOUT_STEPS = [
  {
    num: "01",
    title: "Understand",
    detail: "Map real daily bottlenecks, cash/stock leakage & goals.",
  },
  {
    num: "02",
    title: "Plan",
    detail: "Approve clear screens, timeline & phased rollout plan.",
  },
  {
    num: "03",
    title: "Tailor",
    detail: "Shape rules, receipts, permissions & management reports.",
  },
  {
    num: "04",
    title: "Launch & Train",
    detail: "Import data, set up hardware & train staff hands-on.",
  },
  {
    num: "05",
    title: "Ongoing Support",
    detail: "Direct priority care & fast updates as you scale.",
  },
];

export function CompanyProfileDossier() {
  const [copiedLink, setCopiedLink] = useState(false);

  const copyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(`${SITE_URL}/profile`);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // ignore
    }
  };

  return (
    <div className="cpPage">
      <div className="container">
        <div className="cpToolbar">
          <div className="cpToolbarLeft">
            <a className="cpBtn" href="/">
              <ArrowLeft size={14} aria-hidden="true" />
              Home
            </a>
            <span className="cpToolbarBadge">2027 Edition</span>
            <span>Executive Company Profile &amp; Brochure</span>
          </div>

          <div className="cpToolbarActions">
            <button type="button" className="cpBtn" onClick={copyShareUrl}>
              {copiedLink ? (
                <>
                  <Check size={14} aria-hidden="true" />
                  Profile link copied
                </>
              ) : (
                <>
                  <Copy size={14} aria-hidden="true" />
                  Copy share link
                </>
              )}
            </button>
            <button
              type="button"
              className="cpBtn cpBtnPrimary"
              onClick={() => window.print()}
            >
              <Printer size={14} aria-hidden="true" />
              Download / Save as PDF
            </button>
            <a className="cpBtn" href="/contact#contact">
              <Send size={14} aria-hidden="true" />
              Book demo
            </a>
          </div>
        </div>

        <article className="cpSheet">
          {/* 1. Executive Cover */}
          <header className="cpCover">
            <div className="cpCoverTop">
              <div className="cpBrandLockup">
                <span className="cpLogoBox" aria-hidden="true">
                  <svg viewBox="0 0 64 64" fill="none">
                    <defs>
                      <linearGradient
                        id="cpBg"
                        x1="8"
                        y1="4"
                        x2="56"
                        y2="60"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="#17444B" />
                        <stop offset="55%" stopColor="#0E2B31" />
                        <stop offset="100%" stopColor="#07191E" />
                      </linearGradient>
                      <linearGradient
                        id="cpMark"
                        x1="16"
                        y1="14"
                        x2="50"
                        y2="50"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="#7BF5E4" />
                        <stop offset="52%" stopColor="#2DD4BF" />
                        <stop offset="100%" stopColor="#14B8A6" />
                      </linearGradient>
                    </defs>
                    <rect
                      x="1"
                      y="1"
                      width="62"
                      height="62"
                      rx="16.5"
                      fill="url(#cpBg)"
                      stroke="#5EEAD4"
                      strokeOpacity="0.4"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M18 18.5C18 16.567 19.567 15 21.5 15H46.5C47.881 15 49 16.119 49 17.5C49 18.234 48.678 18.932 48.119 19.408L43.82 23.065C43.168 23.62 42.339 23.925 41.482 23.925H27.2V29.8H38.6C39.981 29.8 41.1 30.919 41.1 32.3C41.1 33.005 40.803 33.677 40.281 34.151L36.592 37.503C35.949 38.088 35.112 38.412 34.244 38.412H27.2V46.5C27.2 47.881 26.081 49 24.7 49H21.2C19.433 49 18 47.567 18 45.8V18.5Z"
                      fill="url(#cpMark)"
                    />
                    <rect
                      x="41.5"
                      y="39.5"
                      width="8.5"
                      height="8.5"
                      rx="2.6"
                      fill="#F8EFBF"
                    />
                  </svg>
                </span>
                <div>
                  <strong>Falah Tech</strong>
                  <small>Enterprise Business Software &amp; Dedicated Support</small>
                </div>
              </div>
              <span className="cpEditionPill">2027 Executive Company Profile</span>
            </div>

            <div className="cpCoverBody">
              <h1>
                Operational software built around how your business{" "}
                <span>actually works.</span>
              </h1>
              <p>
                Falah Tech partners with retail chains, independent shops, gyms,
                restaurants, law firms, and banking departments to replace
                scattered spreadsheets and unreliable tools with fast,
                offline-capable software — backed by hands-on staff training and
                direct long-term support.
              </p>
            </div>

            <div className="cpCoverStats">
              <div className="cpCoverStat">
                <strong>8 Systems</strong>
                <span>Proven production platforms ready to adapt</span>
              </div>
              <div className="cpCoverStat">
                <strong>800+</strong>
                <span>Bank branches covered under live compliance</span>
              </div>
              <div className="cpCoverStat">
                <strong>100%</strong>
                <span>Offline-ready counters &amp; front desks</span>
              </div>
              <div className="cpCoverStat">
                <strong>Direct SLA</strong>
                <span>Founder-level ongoing support included</span>
              </div>
            </div>
          </header>

          {/* 2. Support Guarantee */}
          <section className="cpBlock cpBlockAlt">
            <div className="cpBlockHead">
              <div>
                <span className="eyebrow on">Our biggest commitment</span>
                <h2>The Falah Tech Support Guarantee.</h2>
              </div>
              <p>
                Software only delivers return on investment when your team is
                confidently supported every day they use it.
              </p>
            </div>
            <div className="cpGuaranteeGrid">
              {SUPPORT_PILLARS.map((item) => (
                <div className="cpGuaranteeItem" key={item.num}>
                  <span>{item.num}</span>
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. All 8 Production Systems */}
          <section className="cpBlock">
            <div className="cpBlockHead">
              <div>
                <span className="eyebrow on">Production portfolio</span>
                <h2>Eight proven systems ready for your business.</h2>
              </div>
              <p>
                Every platform is proven in real daily operations and can be
                adapted directly to your branches, branding, and tax rules.
              </p>
            </div>
            <div className="cpSystemsGrid">
              {workProjects.map((project) => (
                <div className="cpSysCard" key={project.slug}>
                  <div className="cpSysThumb">
                    {project.introVideo?.posterSrc && (
                      <Image
                        src={project.introVideo.posterSrc}
                        alt={project.title}
                        width={320}
                        height={200}
                        sizes="180px"
                      />
                    )}
                  </div>
                  <div className="cpSysCopy">
                    <span className="cpSysKicker">{project.kicker}</span>
                    <h3>
                      <a href={`/work/${project.slug}`}>{project.title}</a>
                    </h3>
                    <p>{project.shortDescription}</p>
                    <div className="cpSysTags">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Engagement Models & 5-Step Methodology */}
          <section className="cpBlock cpBlockAlt">
            <div className="cpBlockHead">
              <div>
                <span className="eyebrow on">How we partner</span>
                <h2>Three clear ways to launch — one structured process.</h2>
              </div>
              <p>
                Start with a proven system adapted to your business or build a
                dedicated custom platform around your exact workflow.
              </p>
            </div>

            <div className="cpEngGrid">
              <div className="cpEngCard">
                <small>01 · Custom Build</small>
                <h3>Custom Business Systems</h3>
                <p>
                  Bespoke operational platforms designed around your approvals,
                  multi-branch rules, accounting flow, and executive reporting.
                </p>
              </div>
              <div className="cpEngCard cpEngCard--accent">
                <small>02 · Fastest Launch</small>
                <h3>Ready-to-Adapt Platforms</h3>
                <p>
                  Launch faster by tailoring any of our 8 proven systems (ERP,
                  POS, MMS, Dineora, Legal, Banking) directly to your brand.
                </p>
              </div>
              <div className="cpEngCard">
                <small>03 · Long-Term Partner</small>
                <h3>Dedicated Ongoing Support</h3>
                <p>
                  Priority troubleshooting, staff onboarding, tax updates, and
                  continuous improvements as your business expands through 2027.
                </p>
              </div>
            </div>

            <div className="cpStepsRow">
              {ROLLOUT_STEPS.map((step) => (
                <div className="cpStepBox" key={step.num}>
                  <em>STEP {step.num}</em>
                  <strong>{step.title}</strong>
                  <span>{step.detail}</span>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Closing Contact */}
          <footer className="cpClosing">
            <div>
              <h2>Ready to see a live walkthrough for your business?</h2>
              <p>
                Talk directly with the founder — zero sales runaround, clear
                timeline, and dedicated support from day one.
              </p>
            </div>
            <div className="cpClosingContacts">
              <span>{SITE_URL.replace(/^https?:\/\//, "")}</span>
              <a href="mailto:hello@falah-tech.com">
                <Mail
                  size={14}
                  aria-hidden="true"
                  style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }}
                />
                hello@falah-tech.com
              </a>
              {WHATSAPP_NUMBER && (
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle
                    size={14}
                    aria-hidden="true"
                    style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }}
                  />
                  WhatsApp: +{WHATSAPP_NUMBER}
                </a>
              )}
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
}
