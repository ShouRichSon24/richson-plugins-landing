import type { SVGProps } from "react";

// Ikon line-art tipis & presisi (gaya Phosphor Light / Remix Line) —
// BUKAN ikon tebal (Lucide/FA/Material) sesuai aturan skill §2.
// Semua ikon brand (Discord, X, Instagram, YouTube) memakai path fill standar.

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Stroke({ size = 20, children, ...rest }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

export function CartIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M6.2 8h11.6l-1.05 10.15a1.9 1.9 0 0 1-1.88 1.65H9.13a1.9 1.9 0 0 1-1.88-1.65L6.2 8Z" />
      <path d="M9.2 10.5V6.4a2.8 2.8 0 0 1 5.6 0v4.1" />
    </Stroke>
  );
}

export function UserIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <circle cx="12" cy="8" r="3.4" />
      <path d="M4.8 20c1.15-3.3 3.9-4.8 7.2-4.8s6.05 1.5 7.2 4.8" />
    </Stroke>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Stroke>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M5.5 5.5l13 13M18.5 5.5l-13 13" />
    </Stroke>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M6 9.5l6 6 6-6" />
    </Stroke>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M20 20l-4.2-4.2" />
    </Stroke>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M4 12h15M13.5 6.5L19 12l-5.5 5.5" />
    </Stroke>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M7 17L17 7M9.5 7h7.5v7.5" />
    </Stroke>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M12 3.6l2.35 4.76 5.25.76-3.8 3.7.9 5.23L12 15.6l-4.7 2.45.9-5.23-3.8-3.7 5.25-.76L12 3.6Z" />
    </Stroke>
  );
}

export function SparkleIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M12 3.5l1.85 4.55 4.65 1.85-4.65 1.85L12 16.3l-1.85-4.55-4.65-1.85 4.65-1.85L12 3.5Z" />
      <path d="M18.5 15l.75 1.85 1.85.75-1.85.75-.75 1.85-.75-1.85-1.85-.75 1.85-.75.75-1.85Z" />
    </Stroke>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M12 4.5v10M7.5 11l4.5 4.5 4.5-4.5M5 19.5h14" />
    </Stroke>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M12 3.2l6.6 2.8v5.7c0 4.2-2.8 7.1-6.6 8.5-3.8-1.4-6.6-4.3-6.6-8.5V6L12 3.2Z" />
      <path d="M9.2 11.6l2 2 3.8-3.9" />
    </Stroke>
  );
}

export function TrashIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M4.5 7h15M9.5 7V5h5v2M7 7l.7 12h8.6l.7-12M10 11v5M14 11v5" />
    </Stroke>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M12 5v14M5 12h14" />
    </Stroke>
  );
}

export function MinusIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M5 12h14" />
    </Stroke>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M4.5 12.5l5 5 10-11" />
    </Stroke>
  );
}

export function BoltIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M13 2.5L5.5 13.5H11l-1 8 8-11.5H12.5L13 2.5Z" />
    </Stroke>
  );
}

// ---------- Brand (fill) ----------

function Fill({ size = 20, children, ...rest }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

export function DiscordIcon(props: IconProps) {
  return (
    <Fill {...props}>
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.099.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </Fill>
  );
}

export function XTwitterIcon(props: IconProps) {
  return (
    <Fill {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
    </Fill>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    </Stroke>
  );
}

export function YoutubeIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <rect x="2.8" y="5.2" width="18.4" height="13.6" rx="4" />
      <path d="M10.4 9.4v5.2l4.8-2.6-4.8-2.6Z" fill="currentColor" stroke="none" />
    </Stroke>
  );
}