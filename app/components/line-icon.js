const paths = {
  web: 'M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 9h18M6 6.5h.01M9 6.5h.01',
  software: 'm12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5',
  automation: 'M12 3 9 10l-6 2 6 2 3 7 3-7 6-2-6-2-3-7ZM4 4v4M2 6h4M20 16v4m-2-2h4',
  transformation: 'M4 6h15m-3-3 3 3-3 3M20 18H5m3-3-3 3 3 3M5 10v3m14-2v3',
  growth: 'M4 19h16M6 16v-3m5 3V9m5 7V6m-5 2 5-3 3 3',
  product: 'm12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm-8 4.5L12 12l8-4.5M12 12v9',
  operations: 'M5 6h14M5 12h14M5 18h14M9 4v4m6 2v4m-5 2v4',
  finance: 'm3 9 9-5 9 5H3Zm2 11h14M7 12v5m5-5v5m5-5v5',
  education: 'm2.5 9 9.5-5 9.5 5-9.5 5-9.5-5ZM6 11.5v5a11 11 0 0 0 12 0v-5m3.5-2.5v5',
  'services-industry': 'M4 9h16v11H4zM8 9V6a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M4 13h16m-9 0v2h2v-2',
  help: 'M20 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM10 8a2 2 0 1 1 3 1.7c-.65.4-1 .8-1 1.8m0 3.5h.01',
  contact: 'M3 6h18v12H3zm0 1 9 7 9-7',
  target: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-4 0a5 5 0 1 1-10 0 5 5 0 0 1 10 0Zm-4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z',
  design: 'M4 20v-4L16 4l4 4L8 20H4Zm9-13 4 4M4 20h16',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16',
  support: 'M3 13v-1a9 9 0 0 1 18 0v4a4 4 0 0 1-4 4h-3M3 12h4v6H5a2 2 0 0 1-2-2v-4Zm14 0h4v4a2 2 0 0 1-2 2h-2v-6Z',
  workflow: 'M3 4h6v5H3zM15 15h6v5h-6zM3 15h6v5H3zM6 9v6m0-3h12v3',
  chat: 'M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm3 7h.01m4 0h.01m4 0h.01',
  search: 'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-2 4 5 5',
  document: 'M6 3h8l4 4v14H6V3Zm8 0v5h4M9 12h6m-6 4h6',
  megaphone: 'M3 10h4l12-5v14L7 14H3v-4Zm4 4 2 5h2l-1.6-4M21 9v6',
  check: 'M4 4h16v16H4zM8 12l3 3 5-6',
  send: 'm3 11 18-8-7 18-3-8-8-2Zm8 2L21 3',
  refresh: 'M4.5 10A8 8 0 1 1 5 16m-1-6V5m0 5h5',
  server: 'M4 4h16v6H4zm0 10h16v6H4zm3-7h.01M7 17h.01m4-10h6m-6 10h6',
  database: 'M20 6c0 1.66-3.58 3-8 3S4 7.66 4 6s3.58-3 8-3 8 1.34 8 3ZM4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3',
  cloud: 'M7 18a4 4 0 1 1 .6-7.95 5.25 5.25 0 0 1 10.2.95 3.5 3.5 0 0 1-.3 7H7Z',
  shield: 'm12 3 8 3v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-3ZM9 12l2 2 4-4',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-5v5l3 2',
};

export default function Icon({ name, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={paths[name]} />
    </svg>
  );
}
