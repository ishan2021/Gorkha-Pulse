'use client';

import { useState } from 'react';

export default function InquiryForm({ labels, contactEmail }) {
  const [draft, setDraft] = useState('');

  function openDraft(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = String(data.get('title')).trim();
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      data.get('phone') && `Phone: ${data.get('phone')}`,
      data.get('budget') && `Budget: ${data.get('budget')}`,
      `\n${data.get('message')}`,
    ].filter(Boolean).join('\n');
    const url = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft(url);
    window.location.href = url;
  }

  return (
    <form className="inquiry-form" onSubmit={openDraft}>
      <label className="inquiry-wide">{labels.title}<input name="title" required maxLength={150} /></label>
      <label>{labels.name}<input name="name" autoComplete="name" required maxLength={120} /></label>
      <label>{labels.email}<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      <label>{labels.phone}<input name="phone" type="tel" autoComplete="tel" maxLength={50} /></label>
      <label>{labels.budget}<input name="budget" maxLength={100} /></label>
      <label className="inquiry-wide">{labels.message}<textarea name="message" required rows={4} maxLength={1600} /></label>
      <button className="nav-action" type="submit">{labels.submit}<span aria-hidden="true">↗</span></button>
      {draft && <p className="inquiry-wide" role="status">{labels.draftExplanation} <a className="text-link" href={draft}>{labels.draftLink}</a></p>}
    </form>
  );
}
