"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  Palette,
  Play,
  X,
} from "lucide-react";
import { openProjectIntro } from "@/components/intro-video-lightbox";
import "./brand-authority-sections.css";

type ComparisonRow = {
  topic: string;
  sub: string;
  ordinary: string;
  falah: string;
};

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    topic: "After-launch support",
    sub: "When real issues hit during business hours",
    ordinary:
      "Vendor vanishes after final invoice or traps your staff in 3-day ticket queues.",
    falah:
      "Direct founder-level priority support — talk straight to the builder who knows your operation.",
  },
  {
    topic: "Internet & power drops",
    sub: "Busy weekend or evening rush hours",
    ordinary:
      "Cloud-only software freezes queues, breaks shift counts, and halts receipts.",
    falah:
      "100% offline-ready counters & front desks keep billing and auto-sync when connectivity returns.",
  },
  {
    topic: "Staff onboarding",
    sub: "Cashiers, clerks, managers & accountants",
    ordinary:
      "Confusing screens full of developer jargon and generic pre-recorded help links.",
    falah:
      "Plain-language workflows (English, Urdu & Roman Urdu) with hands-on staff training included.",
  },
  {
    topic: "Local tax & business rules",
    sub: "FBR, Khata, customs costing, payroll",
    ordinary:
      "Rigid foreign templates that force your team back into manual Excel spreadsheets.",
    falah:
      "FBR Tier-1 QR, Customer Khata/Udhaar, import landed costing, and statutory payroll built in.",
  },
  {
    topic: "Cost & long-term growth",
    sub: "Opening branches or adding custom reports",
    ordinary:
      "Per-seat cloud subscriptions keep rising forever with rigid feature walls.",
    falah:
      "Practical ownership options (including zero-monthly-fee offline POS) that scale cleanly as you expand.",
  },
];

type IndustryPreset = {
  id: string;
  label: string;
  slug: string;
  systemName: string;
  accent: string;
  duration: string;
  inquiryNeed: string;
  unitLabel: string;
  unitMin: number;
  unitMax: number;
  unitDefault: number;
  volumeLabel: string;
  volumeMin: number;
  volumeMax: number;
  volumeStep: number;
  volumeDefault: number;
  hoursPerUnitMonthly: number;
  hoursPer100VolMonthly: number;
  leakageStopped: string;
  summary: string;
  rolloutSpeed: string;
};

const INDUSTRY_PRESETS: IndustryPreset[] = [
  {
    id: "retail-chain",
    label: "Multi-Branch Retail / Wholesale",
    slug: "full-retail-erp",
    systemName: "Full Retail ERP",
    accent: "#a78bfa",
    duration: "1:50",
    inquiryNeed: "ERP or workflow platform",
    unitLabel: "Stores & warehouses",
    unitMin: 2,
    unitMax: 25,
    unitDefault: 5,
    volumeLabel: "Daily bills across outlets",
    volumeMin: 100,
    volumeMax: 2500,
    volumeStep: 50,
    volumeDefault: 450,
    hoursPerUnitMonthly: 18,
    hoursPer100VolMonthly: 7,
    leakageStopped:
      "Eliminates stock drift between stores, double-entry accounting, import costing mistakes, and weekend POS freezes.",
    summary:
      "Unifies offline counter POS, FBR QR receipts, multi-warehouse stock, supplier imports, automatic midnight Profit & Loss, and payroll.",
    rolloutSpeed: "Phased rollout · Zero counter halt",
  },
  {
    id: "retail-shop",
    label: "Single / Hardware Shop",
    slug: "retail-pos",
    systemName: "Al Madina Retail POS",
    accent: "#34d399",
    duration: "1:00",
    inquiryNeed: "Retail POS",
    unitLabel: "Billing counters / devices",
    unitMin: 1,
    unitMax: 8,
    unitDefault: 2,
    volumeLabel: "Daily bills & Khata entries",
    volumeMin: 30,
    volumeMax: 600,
    volumeStep: 10,
    volumeDefault: 120,
    hoursPerUnitMonthly: 14,
    hoursPer100VolMonthly: 10,
    leakageStopped:
      "Stops Udhaar/Khata disputes, forgotten credit slips, wrong manual totals, and unauthorized margin visibility.",
    summary:
      "100% offline Windows & Android shop POS with Roman Urdu search, dispute-free Customer Khata, Kachi Parchi quotes & Owner PIN profit.",
    rolloutSpeed: "Zero monthly fees · Ready in days",
  },
  {
    id: "gym",
    label: "Gym & Fitness Club",
    slug: "membership-management",
    systemName: "Membership Management (MMS)",
    accent: "#a3e635",
    duration: "1:30",
    inquiryNeed: "Membership management",
    unitLabel: "Club branches",
    unitMin: 1,
    unitMax: 12,
    unitDefault: 2,
    volumeLabel: "Active members",
    volumeMin: 100,
    volumeMax: 3000,
    volumeStep: 50,
    volumeDefault: 600,
    hoursPerUnitMonthly: 16,
    hoursPer100VolMonthly: 4.5,
    leakageStopped:
      "Stops expired walk-ins and card sharing at QR/RFID turnstiles while boosting renewals via auto 24h/48h WhatsApp alerts.",
    summary:
      "Connects turnstile gates, offline front-desk check-ins, pro-shop supplement POS, class schedules, and member digital QR passes.",
    rolloutSpeed: "Hardware & staff onboarding included",
  },
  {
    id: "restaurant",
    label: "Restaurant & Catering",
    slug: "dineora",
    systemName: "Dineora Platform",
    accent: "#fb923c",
    duration: "2:00",
    inquiryNeed: "Restaurant or catering platform",
    unitLabel: "Branches / kitchens",
    unitMin: 1,
    unitMax: 15,
    unitDefault: 2,
    volumeLabel: "Daily orders & covers",
    volumeMin: 50,
    volumeMax: 1200,
    volumeStep: 25,
    volumeDefault: 250,
    hoursPerUnitMonthly: 15,
    hoursPer100VolMonthly: 6,
    leakageStopped:
      "Eliminates voided orders on sold-out dishes, kitchen pass delays, and unbilled catering deposits.",
    summary:
      "Syncs counter & table POS, live kitchen display tickets, 1-tap sold-out dish toggles, catering bookings, and repeat-guest loyalty.",
    rolloutSpeed: "Menu setup & team training included",
  },
  {
    id: "legal",
    label: "Law Firm / Advocates",
    slug: "case-management",
    systemName: "Case Management Portal",
    accent: "#f59e0b",
    duration: "1:20",
    inquiryNeed: "Legal case management",
    unitLabel: "Advocates & clerks",
    unitMin: 2,
    unitMax: 30,
    unitDefault: 6,
    volumeLabel: "Active court cases",
    volumeMin: 40,
    volumeMax: 1500,
    volumeStep: 20,
    volumeDefault: 220,
    hoursPerUnitMonthly: 8,
    hoursPer100VolMonthly: 5.5,
    leakageStopped:
      "Prevents missed multi-district hearings, lost court orders, and hours wasted writing daily cause lists & client WhatsApps.",
    summary:
      "Centralizes district court calendars, full case diaries, 1-click printable cause lists, and 15 ready WhatsApp client templates.",
    rolloutSpeed: "Districts & courts tailored fast",
  },
  {
    id: "banking",
    label: "Banking / Field Compliance",
    slug: "shariah-support-services",
    systemName: "Shariah Support & Services",
    accent: "#2dd4bf",
    duration: "2:15",
    inquiryNeed: "Banking compliance & audits",
    unitLabel: "Field officers / scholars",
    unitMin: 5,
    unitMax: 100,
    unitDefault: 15,
    volumeLabel: "Branches under oversight",
    volumeMin: 50,
    volumeMax: 1000,
    volumeStep: 25,
    volumeDefault: 400,
    hoursPerUnitMonthly: 12,
    hoursPer100VolMonthly: 6,
    leakageStopped:
      "Replaces paper sheets, WhatsApp DAR updates, and memory-based interviews with verifiable photo evidence and instant KPI reports.",
    summary:
      "Unites a Scholar Field Mobile & Web App with a centralized Management Command Center and 1-click PDF/Excel compliance exports.",
    rolloutSpeed: "Tailored to your exact audit rubric",
  },
];

export function BrandAuthoritySection() {
  const [selectedId, setSelectedId] = useState<string>(INDUSTRY_PRESETS[0].id);
  const preset =
    INDUSTRY_PRESETS.find((p) => p.id === selectedId) ?? INDUSTRY_PRESETS[0];

  const [units, setUnits] = useState<number>(preset.unitDefault);
  const [volume, setVolume] = useState<number>(preset.volumeDefault);

  const selectIndustry = (next: IndustryPreset) => {
    setSelectedId(next.id);
    setUnits(next.unitDefault);
    setVolume(next.volumeDefault);
  };

  const hoursSavedMonthly = Math.round(
    units * preset.hoursPerUnitMonthly +
      (volume / 100) * preset.hoursPer100VolMonthly,
  );
  const workdaysSavedYearly = Math.max(
    12,
    Math.round((hoursSavedMonthly * 12) / 8),
  );

  const bookTailoredWalkthrough = () => {
    const prefillMessage = `Industry: ${preset.label}\nRecommended System: ${preset.systemName}\nScale: ${units} ${preset.unitLabel.toLowerCase()}, ~${volume} ${preset.volumeLabel.toLowerCase()}\nEstimated time savings: ~${hoursSavedMonthly} hrs/month.\n\nWe'd like a free live walkthrough and rollout + dedicated support plan.`;
    window.dispatchEvent(
      new CustomEvent("falah:prefill-contact", {
        detail: {
          need: preset.inquiryNeed,
          message: prefillMessage,
        },
      }),
    );
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.href = "/contact#contact";
    }
  };

  return (
    <section className="baSection" id="why-falah">
      <div className="container">
        {/* 1. Verified Operational Proof Strip */}
        <div className="baScaleGrid" aria-label="Verified operational proof">
          <div className="baScaleCard baScaleCard--navy">
            <span className="baScaleNum">800+</span>
            <strong className="baScaleLabel">Bank branches covered</strong>
            <p className="baScaleDesc">
              Enterprise field compliance, photo evidence, and KPI oversight built
              for real nationwide branch networks.
            </p>
          </div>
          <div className="baScaleCard">
            <span className="baScaleNum">8</span>
            <strong className="baScaleLabel">Production systems shipped</strong>
            <p className="baScaleDesc">
              Proven software ready to adapt across retail ERP, offline POS,
              gyms, restaurants, law firms, and banking.
            </p>
          </div>
          <div className="baScaleCard">
            <span className="baScaleNum">100%</span>
            <strong className="baScaleLabel">Offline counter resilience</strong>
            <p className="baScaleDesc">
              Keep billing, unlocking turnstile gates, and printing receipts even
              when branch Wi-Fi or power cuts out.
            </p>
          </div>
          <div className="baScaleCard">
            <span className="baScaleNum">1-to-1</span>
            <strong className="baScaleLabel">Direct founder support</strong>
            <p className="baScaleDesc">
              Hands-on staff training, safe data migration, and fast priority help
              long after launch day.
            </p>
          </div>
        </div>

        {/* 2. Ordinary Software Vendors vs. Falah Tech */}
        <div className="sectionHead">
          <div>
            <span className="eyebrow on">The Falah Tech difference</span>
            <h2>Why growing businesses leave ordinary vendors for us.</h2>
          </div>
          <p>
            Buying software is easy — keeping your branches running smoothly two
            years later is where most vendors fail.
          </p>
        </div>

        <div className="baCompareWrap">
          <div className="baCompareHead" aria-hidden="true">
            <div className="baCompareColHead">What matters daily</div>
            <div className="baCompareColHead">Ordinary software vendors</div>
            <div className="baCompareColHead baCompareColHead--falah">
              <span>Falah Tech</span>
              <span className="baCompareBadge">Support Included</span>
            </div>
          </div>

          {COMPARISON_ROWS.map((row) => (
            <div className="baCompareRow" key={row.topic}>
              <div className="baCompareCell baCompareCell--topic">
                <strong>{row.topic}</strong>
                <span>{row.sub}</span>
              </div>
              <div className="baCompareCell baCompareCell--other">
                <span className="baIconBad" aria-hidden="true">
                  <X size={13} />
                </span>
                <span>{row.ordinary}</span>
              </div>
              <div className="baCompareCell baCompareCell--falah">
                <span className="baIconGood" aria-hidden="true">
                  <Check size={13} />
                </span>
                <span>{row.falah}</span>
              </div>
            </div>
          ))}
        </div>

        {/* 3. Interactive Business ROI & System Fit Estimator */}
        <div className="baEstimator" id="estimator">
          <div className="baEstHead">
            <div>
              <span className="eyebrow on">15-second business fit check</span>
              <h2>See how much time &amp; friction Falah Tech removes for you.</h2>
            </div>
            <p>
              Pick your business type and adjust your scale to see the exact
              system fit, video demo, and estimated monthly staff hours saved.
            </p>
          </div>

          <div
            className="baIndustryTabs"
            role="tablist"
            aria-label="Choose your business type"
          >
            {INDUSTRY_PRESETS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === preset.id}
                className={`baIndTab${item.id === preset.id ? " isActive" : ""}`}
                onClick={() => selectIndustry(item)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="baEstGrid">
            <div className="baEstControls">
              <div className="baSliderBlock">
                <label htmlFor="baUnitsSlider">
                  <span>{preset.unitLabel}</span>
                  <output htmlFor="baUnitsSlider">{units}</output>
                </label>
                <input
                  id="baUnitsSlider"
                  type="range"
                  className="baSlider"
                  min={preset.unitMin}
                  max={preset.unitMax}
                  step={1}
                  value={units}
                  onChange={(e) => setUnits(Number(e.target.value))}
                />
                <div className="baSliderScale">
                  <span>{preset.unitMin}</span>
                  <span>{preset.unitMax}+</span>
                </div>
              </div>

              <div className="baSliderBlock">
                <label htmlFor="baVolSlider">
                  <span>{preset.volumeLabel}</span>
                  <output htmlFor="baVolSlider">
                    {volume.toLocaleString()}
                  </output>
                </label>
                <input
                  id="baVolSlider"
                  type="range"
                  className="baSlider"
                  min={preset.volumeMin}
                  max={preset.volumeMax}
                  step={preset.volumeStep}
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                />
                <div className="baSliderScale">
                  <span>{preset.volumeMin.toLocaleString()}</span>
                  <span>{preset.volumeMax.toLocaleString()}+</span>
                </div>
              </div>

              <div className="baPainBox">
                <small>Primary leakage &amp; delay stopped</small>
                <p>{preset.leakageStopped}</p>
              </div>
            </div>

            <div
              className="baEstResult"
              style={{ ["--est-accent" as string]: preset.accent }}
            >
              <div>
                <div className="baResultTop">
                  <span className="baResultKicker">
                    <i aria-hidden="true" />
                    Recommended system match
                  </span>
                  <span className="baResultGuarantee">{preset.rolloutSpeed}</span>
                </div>

                <div className="baResultTitle" style={{ marginTop: 14 }}>
                  <h3>{preset.systemName}</h3>
                  <p>{preset.summary}</p>
                </div>
              </div>

              <div className="baResultMetrics">
                <div className="baMetricBox">
                  <small>Est. staff time saved</small>
                  <strong>~{hoursSavedMonthly} hrs / mo</strong>
                  <span>Manual counting, re-entry &amp; chasing</span>
                </div>
                <div className="baMetricBox">
                  <small>Annual focus reclaimed</small>
                  <strong>~{workdaysSavedYearly} workdays / yr</strong>
                  <span>Backed by direct ongoing support</span>
                </div>
              </div>

              <div className="baResultActions">
                <button
                  type="button"
                  className="baBtnPrimary"
                  onClick={bookTailoredWalkthrough}
                >
                  <span>Book tailored walkthrough</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="baBtnGhost"
                  onClick={() => openProjectIntro(preset.slug)}
                >
                  <Play size={13} fill="currentColor" aria-hidden="true" />
                  <span>Watch intro ({preset.duration})</span>
                </button>
                <a className="baBtnGhost" href={`/work/${preset.slug}`}>
                  <span>Explore</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="baProfileBar">
            <p>
              <strong>Sharing with partners or decision-makers?</strong> Send our
              executive brochure or official brand kit in one click.
            </p>
            <div className="baProfileLinks">
              <a className="baProfileLink" href="/profile">
                <FileText size={14} aria-hidden="true" />
                <span>2027 Company Profile (PDF)</span>
              </a>
              <a className="baProfileLink" href="/brand">
                <Palette size={14} aria-hidden="true" />
                <span>Brand Identity Kit</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
