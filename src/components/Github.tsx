import type { SVGProps } from 'react'

// Brand marks are separate from the Lucide interface icon set.
export function Github({ size = 24, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M9 19c-4.3 1.3-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.95-2.65c3.17-.35 6.5-1.56 6.5-7a5.5 5.5 0 0 0-1.5-3.8 5.1 5.1 0 0 0-.09-3.8s-1.18-.35-3.96 1.47a13.8 13.8 0 0 0-7.2 0C5.02.5 3.84.85 3.84.85a5.1 5.1 0 0 0-.09 3.8 5.5 5.5 0 0 0-1.5 3.8c0 5.43 3.33 6.64 6.5 7A3.4 3.4 0 0 0 8 18.1V22"
        transform="translate(1 .5) scale(.91)"
      />
    </svg>
  )
}
