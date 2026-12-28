import type { CSSProperties, ReactNode } from 'react';
import type { AccentTheme } from '../types/exam';

interface EnergyFrameProps {
  theme: AccentTheme;
  soft?: boolean;
  speedSeconds?: number;
  className?: string;
  innerClassName?: string;
  surfaceColor?: string;
  children: ReactNode;
}

export function EnergyFrame({
  theme,
  soft = false,
  speedSeconds = 9,
  className = '',
  innerClassName = '',
  surfaceColor = '#0f172a',
  children,
}: EnergyFrameProps) {
  const styleVars = {
    '--beam-a': theme.beamA,
    '--beam-b': theme.beamB,
    '--beam-glow': theme.glowA,
    '--beam-glow-b': theme.glowB,
    '--beam-speed': `${speedSeconds}s`,
    '--box-surface': surfaceColor,
  } as CSSProperties;

  return (
    <div
      style={styleVars}
      className={`energy-box ${soft ? 'energy-box-soft' : ''} ${className}`}
    >
      <div className={`energy-box-inner ${innerClassName}`}>{children}</div>
    </div>
  );
}
