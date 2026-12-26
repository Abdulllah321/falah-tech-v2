"use client";

import Image from "next/image";
import { useState } from "react";
import { Check, Copy, Download, FileText, Mail } from "lucide-react";
import "./brand-kit-page.css";

const BRAND_COLORS = [
  { name: "Falah Deep Navy", hex: "#102B2F", role: "Primary authority surface" },
  { name: "Kinetic Teal", hex: "#14B8A6", role: "Interactive brand accent" },
  { name: "Luminous Mint", hex: "#2DD4BF", role: "Dark-mode highlights & CTAs" },
  { name: "Warm Spark Gold", hex: "#F8EFBF", role: "Monogram spark & callouts" },
  { name: "Executive Paper", hex: "#F7F8F2", role: "Clean daylight canvas" },
];

const SIGNATURE_HTML = `<table cellpadding="0" cellspacing="0" border="0" style="font-family:Inter,Segoe UI,Arial,sans-serif;color:#102B2F;border-collapse:collapse;max-width:520px;">
  <tr>
    <td style="padding-right:16px;vertical-align:top;">
      <a href="https://www.falah-tech.com" target="_blank" style="text-decoration:none;display:block;">
        <img src="https://www.falah-tech.com/brand/brand-avatar-1024.png" alt="Falah Tech" width="64" height="64" style="display:block;border-radius:14px;border:1px solid #DCE8E3;" />
      </a>
    </td>
    <td style="border-left:2px solid #14B8A6;padding-left:16px;vertical-align:top;">
      <div style="font-size:17px;font-weight:800;color:#102B2F;letter-spacing:-0.02em;line-height:1.2;">Abdullah Sufyan</div>
      <div style="font-size:12px;font-weight:700;color:#087F73;margin-top:2px;">Founder · Falah Tech</div>
      <div style="font-size:11px;color:#495D5C;margin-top:6px;line-height:1.45;">
        Custom Business Software, Offline-First POS &amp; Enterprise ERP<br/>
        <strong style="color:#102B2F;">Dedicated Ongoing Support Included</strong>
      </div>
      <div style="margin-top:9px;font-size:12px;line-height:1.6;">
        <a href="https://www.falah-tech.com" target="_blank" style="color:#087F73;font-weight:700;text-decoration:none;">www.falah-tech.com</a>
        <span style="color:#9EB3AE;padding:0 6px;">|</span>
        <a href="mailto:hello@falah-tech.com" style="color:#102B2F;font-weight:600;text-decoration:none;">hello@falah-tech.com</a>
        <span style="color:#9EB3AE;padding:0 6px;">|</span>
        <a href="https://www.falah-tech.com/profile" target="_blank" style="color:#087F73;font-weight:700;text-decoration:none;">2027 Company Profile (PDF)</a>
      </div>
    </td>
  </tr>
</table>`;

export function BrandKitStudio() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedSig, setCopiedSig] = useState(false);

  const copyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1800);
    } catch {
      // ignore
    }
  };

  const copySignatureHtml = async () => {
    try {
      await navigator.clipboard.writeText(SIGNATURE_HTML);
      setCopiedSig(true);
      window.setTimeout(() => setCopiedSig(false), 2400);
    } catch {
      // ignore
    }
  };

  return (
    <>
      <section className="bkHero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <a href="/#home">Home</a>
              </li>
              <li aria-current="page">Brand Identity Kit</li>
            </ol>
          </nav>
          <span className="eyebrow on" style={{ marginTop: 26 }}>
            Official 2027 Brand Identity
          </span>
          <h1>Consistent executive branding across every touchpoint.</h1>
          <p>
            Download Falah Tech&apos;s official LinkedIn cover, WhatsApp
            Business &amp; Facebook banner, 1024px avatar, vector logo, exact
            brand colors, and ready-to-paste HTML email signature.
          </p>
          <div className="bkHeroActions">
            <a className="btn btnPrimary" href="/profile">
              <FileText size={16} aria-hidden="true" />
              Open 2027 Company Profile (PDF)
            </a>
            <a
              className="btn btnOutline"
              href="/brand/falah-tech-mark.svg"
              download="falah-tech-logo.svg"
            >
              <Download size={15} aria-hidden="true" />
              Download SVG Logo
            </a>
          </div>
        </div>
      </section>

      <section className="bkSection bkSectionAlt">
        <div className="container">
          <div className="sectionHead">
            <div>
              <span className="eyebrow on">Social &amp; executive covers</span>
              <h2>Ready-to-upload off-site brand assets.</h2>
            </div>
            <p>
              Sized to exact platform specifications so your LinkedIn, WhatsApp
              Business, Facebook, and client pitch decks match your website.
            </p>
          </div>

          <div className="bkAssetGrid">
            <div className="bkAssetCard bkAssetCard--wide">
              <div className="bkAssetPreview">
                <Image
                  src="/brand/linkedin-banner.png"
                  alt="Falah Tech LinkedIn Banner 1584x396"
                  width={1584}
                  height={396}
                  sizes="(max-width: 960px) 94vw, 1140px"
                />
              </div>
              <div className="bkAssetMeta">
                <div>
                  <small>1584 × 396 px · PNG</small>
                  <h3>LinkedIn Company &amp; Founder Cover</h3>
                  <p>
                    Safe left margin keeps text completely clear of your profile
                    avatar.
                  </p>
                </div>
                <a
                  className="btn btnPrimary"
                  href="/brand/linkedin-banner.png"
                  download="falah-tech-linkedin-banner.png"
                >
                  <Download size={15} aria-hidden="true" />
                  Download PNG
                </a>
              </div>
            </div>

            <div className="bkAssetCard">
              <div className="bkAssetPreview">
                <Image
                  src="/brand/whatsapp-facebook-cover.png"
                  alt="Falah Tech WhatsApp Business and Facebook Cover 1640x924"
                  width={1640}
                  height={924}
                  sizes="(max-width: 960px) 94vw, 560px"
                />
              </div>
              <div className="bkAssetMeta">
                <div>
                  <small>1640 × 924 px · PNG</small>
                  <h3>WhatsApp Business / Facebook / Pitch Cover</h3>
                  <p>
                    Ideal for WhatsApp Business cover, Facebook page, and slide
                    1 of proposals.
                  </p>
                </div>
                <a
                  className="btn btnPrimary"
                  href="/brand/whatsapp-facebook-cover.png"
                  download="falah-tech-whatsapp-facebook-cover.png"
                >
                  <Download size={15} aria-hidden="true" />
                  Download PNG
                </a>
              </div>
            </div>

            <div className="bkAssetCard">
              <div className="bkAssetPreview bkAssetPreview--square">
                <Image
                  src="/brand/brand-avatar-1024.png"
                  alt="Falah Tech 1024x1024 Square Profile Avatar"
                  width={1024}
                  height={1024}
                  sizes="220px"
                />
              </div>
              <div className="bkAssetMeta">
                <div>
                  <small>1024 × 1024 px · PNG</small>
                  <h3>Official Brand Avatar</h3>
                  <p>
                    Crisp monogram for WhatsApp Business, LinkedIn, Instagram,
                    X, and GitHub.
                  </p>
                </div>
                <a
                  className="btn btnPrimary"
                  href="/brand/brand-avatar-1024.png"
                  download="falah-tech-avatar-1024.png"
                >
                  <Download size={15} aria-hidden="true" />
                  Download PNG
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bkSection">
        <div className="container">
          <div className="sectionHead">
            <div>
              <span className="eyebrow on">Color system</span>
              <h2>Official Falah Tech palette.</h2>
            </div>
            <p>Click any swatch to copy its exact HEX code for slides or print.</p>
          </div>

          <div className="bkColorGrid">
            {BRAND_COLORS.map((c) => (
              <button
                key={c.hex}
                type="button"
                className="bkSwatch"
                onClick={() => copyHex(c.hex)}
              >
                <div
                  className="bkSwatchFill"
                  style={{ background: c.hex }}
                  aria-hidden="true"
                />
                <div className="bkSwatchInfo">
                  <strong>{c.name}</strong>
                  <span>
                    {copiedHex === c.hex ? (
                      <>
                        <Check size={12} aria-hidden="true" />
                        Copied {c.hex}
                      </>
                    ) : (
                      <>
                        <Copy size={12} aria-hidden="true" />
                        {c.hex}
                      </>
                    )}
                  </span>
                  <small>{c.role}</small>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bkSection bkSectionAlt">
        <div className="container">
          <div className="sectionHead">
            <div>
              <span className="eyebrow on">Email signature</span>
              <h2>Fortune-500 HTML email signature for Gmail &amp; Outlook.</h2>
            </div>
            <p>
              Every proposal email you send reinforces your brand, Support
              Guarantee, and 1-click Company Profile PDF link.
            </p>
          </div>

          <div className="bkSigBox">
            <div className="bkSigPreview">
              <span className="bkSigLabel">Live Signature Preview</span>
              <div
                dangerouslySetInnerHTML={{
                  __html: SIGNATURE_HTML.replace(
                    "https://www.falah-tech.com/brand/brand-avatar-1024.png",
                    "/brand/brand-avatar-1024.png",
                  ),
                }}
              />
            </div>

            <div className="bkSigControls">
              <h3>Install in 30 seconds</h3>
              <p>
                Copy the clean table-based HTML below (works across Gmail,
                Outlook, Apple Mail, and Zoho), or download the standalone file
                and paste it into your email signature settings.
              </p>
              <div className="bkSigActions">
                <button
                  type="button"
                  className="btn btnPrimary"
                  onClick={copySignatureHtml}
                >
                  {copiedSig ? (
                    <>
                      <Check size={15} aria-hidden="true" />
                      HTML Signature Copied!
                    </>
                  ) : (
                    <>
                      <Mail size={15} aria-hidden="true" />
                      Copy HTML Signature
                    </>
                  )}
                </button>
                <a
                  className="btn btnOutline"
                  href="/brand/email-signature.html"
                  download="falah-tech-email-signature.html"
                >
                  <Download size={15} aria-hidden="true" />
                  Download .html
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
