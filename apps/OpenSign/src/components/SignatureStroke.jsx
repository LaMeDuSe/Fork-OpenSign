// A hand-drawn signature resting on its signing line. Purely decorative.
const SignatureStroke = ({ className = "", animate = false }) => (
  <svg
    viewBox="0 0 240 80"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M4 68H236" strokeWidth="1" opacity="0.5" />
    <path d="M6 54l8 8m0-8l-8 8" strokeWidth="1.5" opacity="0.6" />
    <path
      className={animate ? "signature-draw" : ""}
      pathLength="1"
      strokeWidth="2.5"
      d="M34 58C46 40 62 10 72 12c9 2-8 34-14 46 8-14 18-26 24-24 5 2-6 20 0 21 7 1 12-20 19-20 5 0-3 17 3 18 8 1 11-30 22-42 6-7 11-3 6 8-6 13-16 26-15 33 1 8 14-5 20-14 2 9 5 13 11 8 6-4 8-13 14-12 5 1-1 12 5 13 9 1 20-14 47-17"
    />
  </svg>
);

export default SignatureStroke;
