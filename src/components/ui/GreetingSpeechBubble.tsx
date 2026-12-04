import { forwardRef } from 'react';

interface GreetingSpeechBubbleProps {
  visible: boolean;
  message: string;
}

/**
 * Floating clay-styled speech bubble positioned cleanly above the character's head.
 */
export const GreetingSpeechBubble = forwardRef<HTMLDivElement, GreetingSpeechBubbleProps>(
  function GreetingSpeechBubble({ visible, message }, ref) {
    return (
      <div
        ref={ref}
        role="status"
        aria-live="polite"
        style={{
          position: 'absolute',
          left: '50%',
          top: '18%',
          transform: visible
            ? 'translate(-50%, -100%) scale(1)'
            : 'translate(-50%, -90%) scale(0.92)',
          opacity: visible ? 1 : 0,
          pointerEvents: 'none',
          transition: 'opacity 280ms ease, transform 280ms ease',
          zIndex: 10,
          maxWidth: 'min(320px, calc(100vw - 32px))',
          background: '#fffdf8',
          color: '#2c241d',
          padding: '11px 16px',
          borderRadius: 18,
          border: '2px solid rgba(72, 62, 50, 0.16)',
          boxShadow: '0 10px 26px rgba(38, 30, 22, 0.14)',
          fontSize: 15,
          fontWeight: 600,
          lineHeight: 1.35,
          textAlign: 'center',
        }}
      >
        <span>{message}</span>
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '26%',
            bottom: -9,
            width: 15,
            height: 15,
            background: '#fffdf8',
            borderRight: '2px solid rgba(72, 62, 50, 0.16)',
            borderBottom: '2px solid rgba(72, 62, 50, 0.16)',
            transform: 'translateX(-50%) rotate(45deg)',
          }}
        />
      </div>
    );
  }
);
