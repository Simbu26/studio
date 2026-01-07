import type { SVGProps } from 'react';

export function CertiTrackLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15.5 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h-1a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h1a2 2 0 0 0 2 2v16a2 2 0 0 1 2 2Z" />
      <path d="M18 7H5" />
      <path d="M12 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
    </svg>
  );
}
