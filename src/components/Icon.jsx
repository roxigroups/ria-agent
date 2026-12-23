const ICON_PATHS = {
  marketing: "M4 10v4h3l8 5V5L7 10H4Zm14-1a4 4 0 0 1 0 6M8 14l1.5 5",
  collection: "M6 3h12v18l-3-2-3 2-3-2-3 2V3Zm3 5h6M9 8c5 0 5 5 0 5l5 4",
  ordering: "M3 5h3l2 10h10l2-7H7M9 20h.01M17 20h.01M12 11l1.5 1.5L17 9",
  distribution:
    "M12 4v5M12 9 5 15M12 9l7 6M12 9v6M12 3h.01M5 18h.01M12 18h.01M19 18h.01",
  chitfund:
    "M12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7ZM12 3h.01M20 9h.01M17.5 18.5h.01M6.5 18.5h.01M4 9h.01",
  institutional:
    "M2 9l10-5 10 5-10 5L2 9Zm4 2.5V17c3 2.5 9 2.5 12 0v-5.5M22 9v6",
  banking: "M3 9l9-5 9 5H3Zm2 11h14M6 12v5M10 12v5M14 12v5M18 12v5",
  arrow: "M5 12h14M13 6l6 6-6 6",
  close: "M6 6l12 12M18 6 6 18",
  menu: "M4 7h16M4 12h16M4 17h16",
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  zoom: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13ZM15.5 15.5 21 21M8 10.5h5M10.5 8v5",
  play: "M8 5l11 7-11 7V5Z",
  pause: "M8 5v14M16 5v14",
  send: "M4 12l16-8-5 16-4-6-7-2Z",
  mic: "M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3ZM5 11a7 7 0 0 0 14 0M12 18v3",
  micOff:
    "M2 2l20 20M9 9v2a3 3 0 0 0 5.12 2.12M15 9.34V6a3 3 0 0 0-5.94-.6M17 16.95A7 7 0 0 1 5 11M19 11a7 7 0 0 1-.11 1.23M12 18v3",
  sound: "M4 10v4h3l5 4V6L7 10H4ZM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11",
  soundOff: "M4 10v4h3l5 4V6L7 10H4ZM22 9l-6 6M16 9l6 6",
  phone:
    "M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z",
  phoneOff:
    "M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91M22 2 2 22",
  mail: "M3 6h18v12H3V6Zm0 1 9 7 9-7",
  pin: "M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12ZM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  info: "M12 11v6M12 7.2v.1M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
  check: "M5 12.5l4.5 4.5L19 7.5",
  down: "M6 9l6 6 6-6",
};

const SOCIAL_PATHS = {
  LinkedIn: "M5 9.5V19M5 5.5v.01M10 19V9.5M10 14c0-6 8-6 8-.5V19",
  Instagram:
    "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4ZM12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM17 7h.01",
  Facebook:
    "M14.5 21v-8h3l.5-3.5h-3.5V7.5c0-1 .5-2 2-2H18V3h-2.5C12.5 3 11 4.5 11 7.5v2H8V13h3v8",
  X: "M4 4l16 16M20 4 4 20",
  YouTube:
    "M5 6h14a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3ZM10 9.5v5l4.5-2.5-4.5-2.5Z",
};

export const iconForSlug = (slug) => slug.split("-")[0];

export function Icon({ name, size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={ICON_PATHS[name] ?? SOCIAL_PATHS[name] ?? ICON_PATHS.arrow} />
    </svg>
  );
}
