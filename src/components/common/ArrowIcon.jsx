export function LishishiLogoMark({ className = '', size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 31"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M1 23.4391H20.4434C22.2929 23.4391 23.7922 21.9398 23.7922 20.0904C23.7922 18.2409 22.2929 16.7416 20.4434 16.7416H3.00135C1.89603 16.7416 1 15.8456 1 14.7403C1 14.1859 1.22992 13.6564 1.63497 13.2779L13.331 2.34931C15.3447 0.467776 18.5011 0.570362 20.3883 2.57868L29.6437 12.4279C30.515 13.3551 31 14.5795 31 15.8519V20.3774V24.9453C31 27.7067 28.7614 29.9453 26 29.9453H1"
        strokeWidth="2"
        strokeLinecap="round"
        stroke="currentColor"
      />
    </svg>
  );
}

export function ArrowRight({ className = '', size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 8H13M13 8L9 4M13 8L9 12"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUpRight({ className = '', size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
