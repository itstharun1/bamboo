type IconProps = {
  className?: string;
};

export function PlateIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}>
      <circle cx="12" cy="12" r="7" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="3" strokeWidth="1.6" />
      <path d="M5 4v4M8 4v4M6.5 8v10" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M18 4c0 1.6-.8 3.2-2 4v10" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function BagIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}>
      <path
        d="M6 9h12l-1 10H7L6 9Zm3 0V7a3 3 0 0 1 6 0v2"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DeliveryIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}>
      <path d="M3 7h11v8H3V7Zm11 3h3l3 3v2h-6v-5Z" strokeWidth="1.6" />
      <circle cx="7.5" cy="17.5" r="1.5" strokeWidth="1.6" />
      <circle cx="17.5" cy="17.5" r="1.5" strokeWidth="1.6" />
    </svg>
  );
}

export function LeafIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}>
      <path
        d="M5 14c0-6 8-10 14-10 0 6-4 14-10 14a4 4 0 0 1-4-4Z"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M8 16c2-4 5-7 9-9" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function SparkIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}>
      <path
        d="m12 3 1.8 4.8L19 10l-5.2 2.1L12 17l-1.8-4.9L5 10l5.2-2.2L12 3Z"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M19 4v3M20.5 5.5h-3M4 17v2M5 18H3" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function GroupIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}>
      <path d="M8 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" strokeWidth="1.6" />
      <path d="M3.5 19a4.5 4.5 0 0 1 9 0M11.5 19a4.5 4.5 0 0 1 9 0" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function FamilyIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}>
      <circle cx="12" cy="7" r="3" strokeWidth="1.6" />
      <circle cx="6" cy="10" r="2.2" strokeWidth="1.6" />
      <circle cx="18" cy="10" r="2.2" strokeWidth="1.6" />
      <path
        d="M8 19a4 4 0 0 1 8 0M2.8 18.5A3.2 3.2 0 0 1 6 15.3M18 15.3a3.2 3.2 0 0 1 3.2 3.2"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ParkingIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}>
      <path
        d="M7 20V4h6a4 4 0 1 1 0 8H7"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PriceTagIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}>
      <path d="M11 4H5v6l8 8 6-6-8-8Z" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="8" cy="8" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function ClockIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}>
      <circle cx="12" cy="12" r="8" strokeWidth="1.6" />
      <path d="M12 8v4l3 2" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PhoneIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}>
      <path
        d="M6 4h3l1.5 4-2 1.5a14 14 0 0 0 5 5L15 13l4 1.5v3c0 .8-.6 1.5-1.4 1.5-7.8.2-13.7-5.8-13.6-13.6C4.5 4.6 5.2 4 6 4Z"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LocationIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}>
      <path
        d="M12 20s6-4.8 6-10a6 6 0 1 0-12 0c0 5.2 6 10 6 10Z"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.2" strokeWidth="1.6" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}>
      <path d="M7 17 17 7M9 7h8v8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}>
      <rect x="4" y="4" width="16" height="16" rx="5" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="3.4" strokeWidth="1.6" />
      <circle cx="17.3" cy="6.8" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}>
      <path
        d="M13 20v-7h2.5l.5-3H13V8.6c0-.9.3-1.6 1.8-1.6H16V4.2c-.6-.1-1.4-.2-2.3-.2-2.4 0-4 1.5-4 4.2V10H7v3h2.7v7H13Z"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
