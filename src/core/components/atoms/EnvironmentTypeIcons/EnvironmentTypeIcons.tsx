import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const baseProps: IconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  "aria-hidden": true,
};

/** Гроубокс — корпус с лампой сверху. */
export function GrowboxIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="4" y="9" width="16" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 9V6.5C7 5.12 8.12 4 9.5 4h5C15.88 4 17 5.12 17 6.5V9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 14h8M12 14v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="7" r="1.25" fill="currentColor" />
    </svg>
  );
}

/** Шкаф — высокий шкаф с дверцами. */
export function CabinetIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="5" y="3" width="14" height="18" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 3v18" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="10" cy="12" r="0.75" fill="currentColor" />
      <circle cx="14" cy="12" r="0.75" fill="currentColor" />
      <path d="M5 8h14" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

/** Стол — столешница на ножках. */
export function TableIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="3" y="9" width="18" height="2.5" rx="0.75" fill="currentColor" />
      <path d="M6 11.5v8M18 11.5v8M10 11.5v5.5M14 11.5v5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M8 6.5h8l1.5 2.5H6.5L8 6.5z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
    </svg>
  );
}

/** Полка — стеллаж с полками. */
export function ShelfIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="5" y="4" width="14" height="16" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 9h14M5 14h14M5 19h14" stroke="currentColor" strokeWidth="1.25" />
      <rect x="7" y="6" width="3" height="2" rx="0.5" fill="currentColor" opacity="0.35" />
      <rect x="7" y="11" width="3" height="2" rx="0.5" fill="currentColor" opacity="0.35" />
    </svg>
  );
}

/** Грядка — участок с рядками. */
export function BedIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="3" y="14" width="18" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M6 14V9.5M10 14V8M14 14V9.5M18 14V8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M3 17h18" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}

/** Комната — план помещения. */
export function RoomIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path
        d="M4 10.5 12 5l8 5.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8.5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect x="10" y="14" width="4" height="6" rx="0.5" stroke="currentColor" strokeWidth="1.25" />
      <path d="M8 12.5h2M14 12.5h2" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}

/** В помещении — закрытое пространство с ламой. */
export function IndoorLocationIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="5" y="9" width="14" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 9V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="4.75" r="1.25" stroke="currentColor" strokeWidth="1.25" />
      <path d="M8 15h8M12 15v4" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}

/** На улице — солнце над грунтом. */
export function OutdoorLocationIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <circle cx="12" cy="7.5" r="2.75" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 3.5v1.25M12 12.25v1.25M8.1 5.6 7.1 4.6M16.9 10.4l-1-1M16.9 5.6l-1 1M8.1 10.4 7.1 11.4M9.5 7.5H8.25M15.75 7.5H14.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path d="M4 18.5h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M7 18.5v-2.5M11 18.5v-3.5M15 18.5v-2.5M19 18.5v-3.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}
