/**
 * Crisp scalable SVG icon primitives for the Lishishi Admin workspace.
 * Silhouettes match the custom workspace icon designs cleanly across mobile through 4K.
 */

export function OverviewIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
      <path
        d="M2.5 7.4L9 2.3L15.5 7.4V14.7C15.5 15.2523 15.0523 15.7 14.5 15.7H3.5C2.94772 15.7 2.5 15.2523 2.5 14.7V7.4Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.8 15.7V10.1H11.2V15.7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MarketsIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
      <circle cx="9" cy="9" r="6.6" stroke="currentColor" strokeWidth="1.4" />
      <ellipse cx="9" cy="9" rx="3.1" ry="6.6" stroke="currentColor" strokeWidth="1.3" />
      <path d="M2.7 6.8H15.3M2.7 11.2H15.3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function ServicesIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
      <circle cx="10.4" cy="5.4" r="2.1" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M10.4 1.9V2.6M10.4 8.2V8.9M6.9 5.4H7.6M13.2 5.4H13.9M7.9 2.9L8.4 3.4M12.4 7.4L12.9 7.9M12.9 2.9L12.4 3.4M8.4 7.4L7.9 7.9"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M2.2 12.2H6.4C7.2 12.2 7.8 12.7 8.4 13.2H10.6C11.1 13.2 11.5 13.6 11.5 14C11.5 14.3 11.2 14.5 10.9 14.5H8.5M4.5 14.2L8.4 15.6C9 15.8 9.7 15.8 10.3 15.5L15.4 13.1C15.9 12.9 16.1 12.3 15.8 11.8C15.5 11.4 14.9 11.3 14.4 11.5L11.4 12.8"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrandsIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
      <rect x="2.6" y="5.8" width="12.8" height="9.4" rx="1.7" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M6.4 5.8V4.3C6.4 3.4 7.1 2.7 8 2.7H10C10.9 2.7 11.6 3.4 11.6 4.3V5.8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path d="M2.9 9.2H15.1" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function NewslettersIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.2 3.3H12.5V14.7H4.4C3.7 14.7 3.2 14.1 3.2 13.4V3.3Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 5.4H14.8V13.4C14.8 14.1 14.2 14.7 13.5 14.7H12.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M5.4 6.2H10.2M5.4 8.9H7.4M8.9 8.9H10.2M5.4 11.6H7.4M8.9 11.6H10.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function FormsIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="2.8" width="12" height="3.2" rx="0.9" stroke="currentColor" strokeWidth="1.35" />
      <path d="M3.3 9H7.4V15H3.3V9Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
      <path d="M9.6 9.3H14.8M9.6 12H14.8M9.6 14.7H13" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  );
}

export function InquiriesIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
      <circle cx="7.4" cy="5.6" r="2.5" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M2.6 15.2C2.6 12.6 4.7 10.6 7.4 10.6C10.1 10.6 12.2 12.6 12.2 15.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M12.3 4.3C12.5 3.6 13.1 3.1 13.9 3.1C14.8 3.1 15.4 3.7 15.4 4.5C15.4 5.2 14.9 5.6 14.3 6C13.9 6.2 13.8 6.5 13.8 7"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <circle cx="13.8" cy="8.9" r="0.7" fill="currentColor" />
    </svg>
  );
}

export function SearchIcon({ size = 14, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <circle cx="7.2" cy="7.2" r="4.8" stroke="currentColor" strokeWidth="1.35" />
      <path d="M10.8 10.8L13.8 13.8" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  );
}

export function DotsIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <circle cx="3.5" cy="8" r="1.2" fill="currentColor" />
      <circle cx="8" cy="8" r="1.2" fill="currentColor" />
      <circle cx="12.5" cy="8" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function GripDotsIcon({ size = 14, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" className={className} aria-hidden="true">
      <circle cx="4.5" cy="3" r="1" fill="currentColor" />
      <circle cx="9.5" cy="3" r="1" fill="currentColor" />
      <circle cx="4.5" cy="7" r="1" fill="currentColor" />
      <circle cx="9.5" cy="7" r="1" fill="currentColor" />
      <circle cx="4.5" cy="11" r="1" fill="currentColor" />
      <circle cx="9.5" cy="11" r="1" fill="currentColor" />
    </svg>
  );
}

export function SortIcon({ size = 14, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M5 3.2V12.8M5 3.2L3 5.2M5 3.2L7 5.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11 12.8V3.2M11 12.8L9 10.8M11 12.8L13 10.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronDownIcon({ size = 12, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" className={className} aria-hidden="true">
      <path d="M3.5 5.2L7 8.8L10.5 5.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronRightIcon({ size = 12, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" className={className} aria-hidden="true">
      <path d="M5.2 3.5L8.8 7L5.2 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowLeftIcon({ size = 14, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M12.5 8H3.5M3.5 8L7.5 4M3.5 8L7.5 12" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ExportDownIcon({ size = 14, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M8 2.8V10.6M8 10.6L5 7.6M8 10.6L11 7.6" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 13.2H13" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  );
}

export function MenuIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M3 5.5H17M3 10H17M3 14.5H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function EyeIcon({ size = 15, off = false, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
      <path
        d="M2.2 9C3.9 5.9 6.3 4.4 9 4.4C11.7 4.4 14.1 5.9 15.8 9C14.1 12.1 11.7 13.6 9 13.6C6.3 13.6 3.9 12.1 2.2 9Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="9" r="2.1" stroke="currentColor" strokeWidth="1.35" />
      {off && <path d="M3 15L15 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />}
    </svg>
  );
}
