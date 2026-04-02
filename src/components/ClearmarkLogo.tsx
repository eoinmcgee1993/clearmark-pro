const ClearmarkLogo = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Shield body */}
    <path
      d="M20 2L4 10V20C4 30.5 11 36.5 20 38C29 36.5 36 30.5 36 20V10L20 2Z"
      fill="hsl(var(--primary))"
      fillOpacity="0.08"
      stroke="hsl(var(--primary))"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    {/* Inner shield line */}
    <path
      d="M20 6L8 12V20C8 28.5 13 33.5 20 35C27 33.5 32 28.5 32 20V12L20 6Z"
      fill="none"
      stroke="hsl(var(--primary))"
      strokeWidth="0.75"
      strokeOpacity="0.3"
      strokeLinejoin="round"
    />
    {/* Checkmark */}
    <path
      d="M14 20L18.5 24.5L26.5 15.5"
      stroke="hsl(var(--primary))"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ClearmarkLogo;
