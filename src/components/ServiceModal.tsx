"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { SERVICES, ServiceKey } from "@/data/site";
import { useLenis } from "./SmoothScrollProvider";

interface ServiceModalProps {
  serviceKey: ServiceKey | null;
  onClose: () => void;
}

export function ServiceModal({ serviceKey, onClose }: ServiceModalProps) {
  const lenis = useLenis();
  const boxRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);
  const service = serviceKey
    ? SERVICES.find((s) => s.key === serviceKey)
    : null;

  useEffect(() => {
    if (!service) return;

    const prevOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    boxRef.current?.querySelector<HTMLButtonElement>("button")?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
      if (e.key === "Tab") {
        const items = boxRef.current?.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])",
        );
        if (!items?.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [service, lenis]);

  if (!service) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        ref={boxRef}
        className="modal-box"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close service details"
        >
          &times;
        </button>

        <span className="eyebrow">
          {service.number} • {service.modalCode}
        </span>
        <h2 className="modal-title" id="service-modal-title">
          {service.title}
        </h2>
        <p className="modal-overview">{service.overview}</p>

        <h3 className="modal-subtitle">Scope of Deliverables:</h3>
        <ul className="modal-list">
          {service.deliverables.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="modal-standards">
          <strong>Applicable Standards:</strong> {service.codes}
        </div>

        <div className="modal-actions">
          <Link
            className="b sm"
            href={`/contact?service=${encodeURIComponent(service.key)}`}
            onClick={onClose}
          >
            Request Consultation for this Service
          </Link>
          <button type="button" className="b sm o" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
