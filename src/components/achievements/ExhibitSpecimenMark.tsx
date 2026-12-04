import type { ExhibitTheme } from '../../data/achievementVault';

/**
 * Abstract architectural hairline specimens giving each competition exhibit
 * a distinct identity without fabricating official event logos or trophies.
 */
export function ExhibitSpecimenMark({ theme }: { theme: ExhibitTheme }) {
  const baseProps = {
    viewBox: '0 0 88 48',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.25,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };

  switch (theme) {
    case 'amber':
      return (
        <svg className="vault-specimen" {...baseProps}>
          <circle cx="44" cy="24" r="17" strokeOpacity="0.4" />
          <circle cx="44" cy="24" r="9" />
          <path d="M12 24h20M56 24h20M44 4v6M44 38v6" strokeOpacity="0.7" />
        </svg>
      );
    case 'blue':
      return (
        <svg className="vault-specimen" {...baseProps}>
          <rect x="14" y="10" width="24" height="28" rx="2" />
          <rect x="44" y="10" width="30" height="12" rx="2" strokeOpacity="0.7" />
          <rect x="44" y="26" width="30" height="12" rx="2" strokeOpacity="0.45" />
          <path d="M20 18h12M20 24h8" />
        </svg>
      );
    case 'violet':
      return (
        <svg className="vault-specimen" {...baseProps}>
          <polygon points="44,8 66,38 22,38" strokeOpacity="0.55" />
          <path d="M10 24h24M54 24h24M44 8v30" />
          <circle cx="44" cy="24" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'sage':
      return (
        <svg className="vault-specimen" {...baseProps}>
          <path d="M12 34h16V24h18V14h30" />
          <path d="M12 38h64" strokeOpacity="0.35" />
          <circle cx="28" cy="24" r="2" fill="currentColor" />
          <circle cx="46" cy="14" r="2" fill="currentColor" />
        </svg>
      );
  }
}

export function CommunityLatticeMark() {
  return (
    <svg
      className="vault-recognition__mark"
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="22" strokeOpacity="0.32" />
      <circle cx="32" cy="32" r="12" strokeOpacity="0.7" />
      <circle cx="32" cy="10" r="3" fill="currentColor" />
      <circle cx="54" cy="32" r="3" fill="currentColor" />
      <circle cx="32" cy="54" r="3" fill="currentColor" />
      <circle cx="10" cy="32" r="3" fill="currentColor" />
      <circle cx="32" cy="32" r="3.5" fill="currentColor" />
    </svg>
  );
}
