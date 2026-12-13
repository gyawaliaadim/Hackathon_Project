export default function LeafMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="9" fill="#08671E" />
      <path d="M9 22c0-8 5-13 14-13 0 8-5 13-14 13Z" fill="#68D848" />
      <path d="M9 23l9-9" stroke="#000C06" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}