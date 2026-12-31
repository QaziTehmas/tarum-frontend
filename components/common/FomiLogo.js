"use client";

export default function FomiLogo({ className = "w-7 h-7" }) {
  return (
    <svg
      viewBox="0 0 36 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Geometric stylized F matching Fomi reference logo */}
      <path
        d="M5 4C5 1.79086 6.79086 0 9 0H33.5C34.8807 0 35.6915 1.54769 34.9114 2.68737L29.6542 10.3679C29.0947 11.1852 28.1686 11.6739 27.1782 11.6739H15.2V17.4H26.4C27.5046 17.4 28.4 18.2954 28.4 19.4V20.6C28.4 21.7046 27.5046 22.6 26.4 22.6H15.2V41.5C15.2 42.8807 14.0807 44 12.7 44H7.5C6.11929 44 5 42.8807 5 41.5V4Z"
        fill="currentColor"
      />
      {/* Top accent cut notch */}
      <circle cx="29" cy="6" r="1.4" className="fill-fomi-canvas" opacity="0" />
    </svg>
  );
}
