'use client';

import { useEffect, useRef, useState } from 'react';

const stepDefinitions = [
  { key: 'project', options: [['website', 1, 1], ['portal', 2.2, 2.4], ['automation', 1.6, 1.8], ['product', 2.6, 3]] },
  { key: 'scale', options: [['small', 1, 1], ['medium', 1.7, 1.9], ['large', 2.6, 3.2]] },
  { key: 'features', multiple: true, options: [['design', 0.5, 0.5], ['integrations', 0.4, 0.45], ['support', 0.3, 0.35], ['content', 0.45, 0.5]] },
  { key: 'timeline', options: [['flexible', 1, 1], ['fixed', 0.85, 1.15], ['urgent', 0.7, 1.35]] },
];

const defaults = [[0], [0], [], [0]];

function estimateFor(choices, steps, labels) {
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
      [labels.weeks, `${weeks}–${weeks + Math.max(2, Math.round(0.5 * weeks))}`],
      [labels.people, `${people}–${people + 1}`],
      [labels.range, `$${investment}k–${Math.round(1.9 * investment)}k`],
    ],
  };
}

export default function ProjectEstimator({ copy }) {
  const steps = stepDefinitions.map(({ key, multiple, options }) => ({
    ...copy[key],
    multiple,
    options: options.map(([option, ...weights]) => [copy[key].options[option], ...weights]),
  }));
  const [index, setIndex] = useState(0);
  const [choices, setChoices] = useState(defaults);
  const heading = useRef(null);
  const focusNext = useRef(false);
  const step = steps[index];
  const result = step ? null : estimateFor(choices, steps, copy.result);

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
        <p className="eyebrow">{step ? `Step ${index + 1} of ${steps.length} · ${step.name}` : copy.result.label}</p>
        <progress value={Math.min(index + 1, steps.length)} max={steps.length} aria-label="Estimator progress" />
      </header>
      <div className="estimate-body">
        <h3 tabIndex={-1} ref={heading}>{step ? step.heading : copy.result.title}</h3>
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
            <p>{copy.result.description}</p>
          </>
        )}
      </div>
      <div className="estimate-controls">
        <button className="estimate-back" type="button" disabled={index === 0} onClick={() => move(index - 1)}>{copy.buttons.back}</button>
        <button className="button button-small button-dark" type="button" onClick={() => {
          if (step) move(index + 1);
          else { setChoices(defaults); move(0); }
        }}>{index < steps.length - 1 ? copy.buttons.next : step ? copy.buttons.submit : copy.buttons.reset}</button>
      </div>
    </div>
  );
}
