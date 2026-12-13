const paths = {
  light: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5m0-15.6-1.5 1.5M5.7 18.3l-1.5 1.5',
  dark: 'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',
  system: 'M4 3.5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2v-10q0-2 2-2ZM12 17.5V21m-4 0h8',
  check: 'M4 12l5 5L20 6',
  chevron: 'M6 9l6 6 6-6',
  upRight: 'M6 18 18 6M6 6h12v12',
  up: 'M12 20V4m-7 7 7-7 7 7',
  down: 'M12 4v16m-7-7 7 7 7-7',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  menu: 'M3 8h18M3 16h18',
  close: 'M5 5l14 14M5 19 19 5',
  pause: 'M8 5v14M16 5v14',
  play: 'M6 4v16l13-8Z',
  GitHub: 'M9 22v-3.8c-3.6 1.1-3.6-1.6-5-2M15 22v-3.8a3.3 3.3 0 0 0-.9-2.6c3-.34 6-1.46 6-6.3a5 5 0 0 0-1.36-3.52A4.68 4.68 0 0 0 18.6 2S17.5 1.65 15 3.32a13 13 0 0 0-6 0C6.5 1.65 5.4 2 5.4 2a4.68 4.68 0 0 0-.14 3.78A5 5 0 0 0 3.9 9.3c0 4.8 3 5.96 6 6.3a3.3 3.3 0 0 0-.9 2.6',
  LinkedIn: 'M3 9h3.5v12H3ZM4.75 3a1.8 1.8 0 1 0 .01 3.6A1.8 1.8 0 0 0 4.75 3ZM10 9h3.4v1.7C14 9.6 15.1 8.8 17 8.8c3.4 0 4 2.35 4 5.4V21h-3.5v-6c0-1.4-.1-3-1.9-3-1.9 0-2.1 1.6-2.1 3V21H10Z',
};

export default function Icon({ name, size = 18 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
