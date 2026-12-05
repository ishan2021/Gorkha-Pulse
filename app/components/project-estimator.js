'use client';

import { useEffect, useRef, useState } from 'react';

const steps = [
  { name: 'What you need', heading: 'What are you building?', hint: 'Pick the closest match.', options: [['Website', 1, 1], ['Web app / portal', 2.2, 2.4], ['AI automation', 1.6, 1.8], ['AI product', 2.6, 3]] },
  { name: 'Project scale', heading: 'How big is the scope?', hint: 'Consider how much of the business it touches.', options: [['Small', 1, 1], ['Medium', 1.7, 1.9], ['Large / multi-system', 2.6, 3.2]] },
  { name: 'Features', heading: 'Anything extra?', hint: 'Select all that apply.', multiple: true, options: [['Brand & design system', 0.5, 0.5], ['Integrations', 0.4, 0.45], ['Ongoing support', 0.3, 0.35], ['Content & SEO', 0.45, 0.5]] },
  { name: 'Timeline', heading: 'When do you need it live?', hint: 'A tighter timeline may need a larger team.', options: [['Flexible', 1, 1], ['Fixed date', 0.85, 1.15], ['As soon as possible', 0.7, 1.35]] },
];

const defaults = [[0], [0], [], [0]];

function estimateFor(choices) {
  const selected = [0, 1, 3, 2].flatMap(index => choices[index].map(choice => ({ option: steps[index].options[choice], extra: steps[index].multiple })));
  let duration = 1;
  let cost = 1;
  for (const { option: [, timeWeight, costWeight], extra } of selected) {
    if (!extra) {
      duration *= timeWeight;
      cost *= costWeight;
    } else {
      duration += timeWeight;
      cost += costWeight;
    }
  }
  const weeks = Math.max(2, Math.round(3.4 * duration));
  const people = Math.min(7, Math.max(2, Math.round(1 + cost / 1.6)));
  const investment = Math.max(1, Math.round(2 * cost));
  return {
    summary: selected.map(({ option: [label], extra }) => extra ? `+ ${label}` : label).join(' · '),
    metrics: [
      ['Weeks', `${weeks}–${weeks + Math.max(2, Math.round(0.5 * weeks))}`],
      ['People on it', `${people}–${people + 1}`],
      ['Indicative range', `$${investment}k–${Math.round(1.9 * investment)}k`],
    ],
  };
}

export default function ProjectEstimator() {
  const [index, setIndex] = useState(0);
  const [choices, setChoices] = useState(defaults);
  const heading = useRef(null);
  const focusNext = useRef(false);
  const step = steps[index];
  const result = step ? null : estimateFor(choices);

  useEffect(() => {
    if (focusNext.current) heading.current?.focus({ preventScroll: true });
    focusNext.current = false;
  }, [index]);

  function move(next) {
    focusNext.current = true;
    setIndex(next);
  }

  function choose(option) {
    setChoices(current => current.map((selected, stepIndex) => {
      if (stepIndex !== index) return selected;
      if (!step.multiple) return [option];
      return selected.includes(option) ? selected.filter(item => item !== option) : [...selected, option];
    }));
  }

  return (
    <div className="estimate-card">
      <header className="estimate-progress">
        <p className="eyebrow">{step ? `Step ${index + 1} of ${steps.length} · ${step.name}` : 'Your indicative estimate'}</p>
        <progress value={Math.min(index + 1, steps.length)} max={steps.length} aria-label="Estimator progress" />
      </header>
      <div className="estimate-body">
        <h3 tabIndex={-1} ref={heading}>{step ? step.heading : 'Indicative investment'}</h3>
        {step ? (
          <>
            <p>{step.hint}</p>
            <fieldset className="estimate-options">
              <legend className="sr-only">{step.name}</legend>
              {step.options.map(([label], option) => (
                <label key={label}>
                  <input type={step.multiple ? 'checkbox' : 'radio'} name={`estimate-${index}`} checked={choices[index].includes(option)} onChange={() => choose(option)} />
                  <span>{label}</span>
                </label>
              ))}
            </fieldset>
          </>
        ) : (
          <>
            <p>{result.summary}</p>
            <dl className="estimate-metrics">{result.metrics.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
            <p>Final scope, timeline and price come from a discovery call. Nepali clients can be quoted in NPR for the same scope.</p>
          </>
        )}
      </div>
      <div className="estimate-controls">
        <button className="estimate-back" type="button" disabled={index === 0} onClick={() => move(index - 1)}>Back</button>
        <button className="button button-small button-dark" type="button" onClick={() => {
          if (step) move(index + 1);
          else { setChoices(defaults); move(0); }
        }}>{index < steps.length - 1 ? 'Continue' : step ? 'See estimate' : 'Start over'}</button>
      </div>
    </div>
  );
}
