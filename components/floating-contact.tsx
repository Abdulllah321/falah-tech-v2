"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Mail, MessageCircle, Send, X } from "lucide-react";
import { INTRO_MODAL_STATE_EVENT } from "@/components/intro-video-lightbox";
import "./floating-contact.css";

const DIRECT_EMAIL = "hello@falah-tech.com";
const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(
  /[^\d]/g,
  "",
);

export function FloatingContact() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onModalState = (e: Event) => {
      const isOpen = Boolean((e as CustomEvent<{ open?: boolean }>).detail?.open);
      setHidden(isOpen);
      if (isOpen) setOpen(false);
    };
    window.addEventListener(INTRO_MODAL_STATE_EVENT, onModalState);
    return () => window.removeEventListener(INTRO_MODAL_STATE_EVENT, onModalState);
  }, []);

  if (hidden) return null;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DIRECT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="fcRoot">
      {open && (
        <div
          className="fcPanel"
          role="dialog"
          aria-label="Direct contact options"
        >
          <div className="fcHead">
            <div>
              <strong>Need software or support?</strong>
              <span>Direct response from Falah Tech</span>
            </div>
            <button
              type="button"
              className="fcClose"
              onClick={() => setOpen(false)}
              aria-label="Close contact menu"
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>
          <div className="fcList">
            <a
              className="fcAction fcActionPrimary"
              href="/contact#contact"
              onClick={() => setOpen(false)}
            >
              <Send size={14} aria-hidden="true" />
              <span>Book a free live demo</span>
            </a>
            {WHATSAPP_NUMBER && (
              <a
                className="fcAction fcActionWa"
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Hi Falah Tech, I'd like to discuss software & support for my business.",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                <MessageCircle size={14} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            )}
            <a
              className="fcAction"
              href={`mailto:${DIRECT_EMAIL}`}
              onClick={() => setOpen(false)}
            >
              <Mail size={14} aria-hidden="true" />
              <span>{DIRECT_EMAIL}</span>
            </a>
            <button type="button" className="fcAction" onClick={copyEmail}>
              {copied ? (
                <Check size={14} aria-hidden="true" />
              ) : (
                <Copy size={14} aria-hidden="true" />
              )}
              <span>{copied ? "Email copied!" : "Copy direct email"}</span>
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        className="fcTrigger"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Talk to us — open contact options"
      >
        <span className="fcDot" aria-hidden="true" />
        <MessageCircle size={16} aria-hidden="true" />
        <span>Talk to us</span>
      </button>
    </div>
  );
}
