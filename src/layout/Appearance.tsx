import { useSyncExternalStore } from 'react';
import Icon from '../components/Icon';
import type { PortfolioContent } from '../i18n/portfolio';

const modes = ['light', 'dark', 'system'] as const;
type Mode = typeof modes[number];

declare global {
  interface Window {
    portfolioAppearance: {
      getSnapshot: () => Mode;
      subscribe: (notify: () => void) => () => void;
      set: (mode: Mode) => void;
    };
  }
}

type AppearanceProps = {
  labels: PortfolioContent['nav']['appearance'];
  open: boolean;
  onToggle: () => void;
  trigger: React.RefObject<HTMLButtonElement | null>;
};

export default function Appearance({ labels, open, onToggle, trigger }: AppearanceProps) {
  const current = useSyncExternalStore(
    notify => window.portfolioAppearance.subscribe(notify),
    () => window.portfolioAppearance.getSnapshot(),
    () => 'system' as const,
  );

  return (
    <div className="appearance">
      <button className="appearance-toggle" ref={trigger} aria-expanded={open} aria-controls="appearance-options"
        aria-label={labels.label + ' · ' + labels[current]} title={labels.label} onClick={onToggle}>
        {modes.map(mode => <span key={mode} data-mode={mode}><Icon name={mode} size={19} /></span>)}
        <Icon name="chevron" size={14} />
      </button>
      <div id="appearance-options" role="group" aria-label={labels.label} hidden={!open}>
        {modes.map(mode => (
          <button key={mode} aria-pressed={mode === current} onClick={() => {
            window.portfolioAppearance.set(mode);
            onToggle();
            trigger.current?.focus();
          }}>
            <Icon name={mode} />{labels[mode]}
            {mode === current && <Icon name="check" size={16} />}
          </button>
        ))}
      </div>
    </div>
  );
}
