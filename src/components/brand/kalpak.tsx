type KalpakProps = {
  className?: string;
  title?: string;
};

/** Line drawing of a kalpak, the traditional Kyrgyz felt hat. */
export function Kalpak({ className, title = "Kalpak, the traditional Kyrgyz felt hat" }: KalpakProps) {
  return (
    <svg className={className} viewBox="0 0 28 34" role="img" aria-label={title}>
      <title>{title}</title>
      <circle cx="14" cy="2.6" r="1.6" fill="var(--color-red)" />
      <path
        d="M14 4.2 C 9.5 6.5 5.6 15 5.2 26 L 22.8 26 C 22.4 15 18.5 6.5 14 4.2 Z"
        fill="#fffdf8"
        stroke="var(--color-ink)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M14 4.6 L 14 26 M9.8 9.5 Q 8.6 18 8.8 26 M18.2 9.5 Q 19.4 18 19.2 26"
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="0.7"
        opacity="0.75"
      />
      <path
        d="M14 24.5 v-3.2 c0 -2.4 -3.4 -2.6 -3.4 -0.4 c0 1.3 1.6 1.4 1.7 0.4 M14 21.3 c0 -2.4 3.4 -2.6 3.4 -0.4 c0 1.3 -1.6 1.4 -1.7 0.4"
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M3.4 25.4 L 13.2 25.4 L 12.6 31.6 L 4.2 31.6 Z M14.8 25.4 L 24.6 25.4 L 23.8 31.6 L 15.4 31.6 Z"
        fill="var(--color-ink)"
      />
    </svg>
  );
}
