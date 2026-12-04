import type { BlueprintIconId } from '../../data/skillsBlueprint';

interface BlueprintIconProps {
  id: BlueprintIconId;
}

/**
 * Minimal architectural vector icons with uniform 1.65px stroke weight
 * tailored for the Engineering Systems Blueprint modules.
 */
export function BlueprintIcon({ id }: BlueprintIconProps) {
  switch (id) {
    case 'code':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8.5 7 3.5 12l5 5" />
          <path d="M15.5 7 20.5 12l-5 5" />
          <path d="m13.5 5-3 14" />
        </svg>
      );
    case 'model':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="5.5" cy="7" r="2" />
          <circle cx="5.5" cy="17" r="2" />
          <circle cx="18.5" cy="12" r="2.2" />
          <path d="M7.5 7.5 16.4 11.4" />
          <path d="M7.5 16.5 16.4 12.6" />
          <circle cx="12" cy="12" r="1.4" />
        </svg>
      );
    case 'vision':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8" />
          <path d="M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8" />
          <path d="M20 16v2.5A1.5 1.5 0 0 1 18.5 20H16" />
          <path d="M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case 'speech':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 12h2" />
          <path d="M8 8.5v7" />
          <path d="M12 5v14" />
          <path d="M16 8.5v7" />
          <path d="M20 11v2" />
        </svg>
      );
    case 'stack':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="4.5" width="16" height="4" rx="1" />
          <rect x="4" y="10.25" width="16" height="4" rx="1" />
          <rect x="4" y="16" width="16" height="4" rx="1" />
        </svg>
      );
    case 'foundations':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="7" y="7" width="10" height="10" rx="1.5" />
          <path d="M10 4v3M14 4v3M10 17v3M14 17v3M4 10h3M4 14h3M17 10h3M17 14h3" />
        </svg>
      );
  }
}
