interface ProgressBarProps {
  value: number;
  max: number;
  label?: string;
}

/** A simple accessible progress bar used across the dashboard and curriculum. */
export function ProgressBar({ value, max, label }: ProgressBarProps) {
  const pct = max <= 0 ? 0 : Math.round((value / max) * 100);
  return (
    <div
      className="progress-bar"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-label={label}
    >
      <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}
