export type CardType = "visa" | "mastercard" | "unknown";

interface CardIconProps {
  tipo: CardType;
  className?: string;
}

export function VisaIcon({ className = "h-6 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 32" className={className} fill="none">
      <rect width="48" height="32" rx="4" fill="#1A1F71" />
      <path d="M18.5 11l-2.8 10h-3.4L9.7 13c-.1-.5-.4-1-.9-1.3A8.5 8.5 0 005.5 11l.1-.5h5.5c.7 0 1.3.5 1.4 1.2l1.3 6.8 3.2-8H18.5z" fill="white" />
      <path d="M25.5 14.3c0-1.7 2.6-1.8 3.7-.6l.4-2c-.8-.3-1.7-.5-2.6-.5-2.8 0-4.8 1.5-4.8 3.6 0 1.6 1.4 2.5 2.5 3 .9.4 1.2.7 1.2 1 0 .5-.7.8-1.5.8-1.4 0-2.2-.5-2.8-.9l-.5 2c.7.4 1.9.7 3.2.7 3 0 5-1.4 5-3.7-.1-2-2.5-2.7-3.8-3.1z" fill="white" />
      <path d="M36.5 11l-1.5 7.3c-.1.5 0 1 .6 1h1.7l.2-1h1.9c.3 1.1.3 1 .7 1h3L41 21h-4.3c-2 0-2.9-1-2.5-2.8l1.5-7.2h2z" fill="white" />
      <path d="M31.5 11l-1.3 10h-2.6l1.4-10h2.5z" fill="white" />
    </svg>
  );
}

export function MastercardIcon({ className = "h-6 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 32" className={className} fill="none">
      <rect width="48" height="32" rx="4" fill="white" stroke="#D0D0D0" />
      <circle cx="18" cy="16" r="8" fill="#EB001B" fillOpacity="0.9" />
      <circle cx="30" cy="16" r="8" fill="#F79E1B" fillOpacity="0.9" />
      <path d="M24 10a8 8 0 000 12 8 8 0 000-12z" fill="#FF5F00" />
    </svg>
  );
}

export function CardIcon({ tipo, className }: CardIconProps) {
  if (tipo === "visa") return <VisaIcon className={className ?? "h-5 w-8"} />;
  if (tipo === "mastercard") return <MastercardIcon className={className ?? "h-5 w-8"} />;
  return null;
}
