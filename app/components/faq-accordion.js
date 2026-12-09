'use client';

import { useId, useState } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function FaqAccordion({ questions }) {
  const id = useId();
  const [active, setActive] = useState(0);

  function updateScrollMeasurements(event) {
    if (event.target !== event.currentTarget || event.propertyName !== 'grid-template-rows') return;
    Lenis.get(document.documentElement)?.resize();
    ScrollTrigger.refresh();
  }

  return (
    <div className="sb-faq-list">
      {questions.map(({ question, answer }, index) => {
        const open = active === index;
        const triggerId = `${id}-question-${index}`;
        const panelId = `${id}-answer-${index}`;

        return (
          <div className="sb-faq-item" key={question}>
            <h3>
              <button
                className="sb-faq-trigger"
                type="button"
                id={triggerId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setActive(open ? null : index)}
              >
                {question}<span aria-hidden="true" />
              </button>
            </h3>
            <div
              className={`sb-faq-panel${open ? ' is-open' : ''}`}
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!open}
              inert={!open}
              onTransitionEnd={updateScrollMeasurements}
            >
              <div><p>{answer}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
