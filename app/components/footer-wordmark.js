'use client';

export default function FooterWordmark({ name }) {
  function moveHighlight(event) {
    const wordmark = event.currentTarget;
    const { left } = wordmark.getBoundingClientRect();
    wordmark.style.setProperty('--highlight-x', `${event.clientX - left}px`);
  }

  return (
    <div className="sb-footer-wordmark" aria-hidden="true" onPointerMove={moveHighlight}>
      {name}
      <span>{name}</span>
    </div>
  );
}
