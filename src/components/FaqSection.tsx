"use client";

import { useState } from "react";
import { FAQS } from "@/data/site";

export function FaqSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="sc alt" id="faq">
      <div className="w">
        <div className="sc-header centered">
          <span className="eyebrow">Useful to know</span>
          <h2>A little clarity before we begin.</h2>
          <p className="lead">
            Common questions about structural audits, testing, and working with
            our team.
          </p>
        </div>

        <div className="faq-list">
          {FAQS.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={faq.question}
                className={`faq-item ${isOpen ? "active" : ""}`.trim()}
              >
                <button
                  type="button"
                  className="faq-q"
                  id={`faq-question-${idx}`}
                  aria-controls={`faq-answer-${idx}`}
                  aria-expanded={isOpen}
                  onClick={() => setActiveIndex(isOpen ? null : idx)}
                >
                  <span>{faq.question}</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                <div className="faq-a" id={`faq-answer-${idx}`} role="region" aria-labelledby={`faq-question-${idx}`} hidden={!isOpen}>{faq.answer}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
