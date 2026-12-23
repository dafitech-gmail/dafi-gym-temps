import { Info } from 'lucide-react';

/**
 * Persistent non-dismissible notice marking this website strictly as a
 * proposal demo. Uses a shared CSS variable (--demo-bar-h) in index.css
 * so the sticky navbar and anchor scroll margins align pixel-for-pixel.
 */
export function DemoNoticeBar() {
  return (
    <div
      role="note"
      aria-label="Proposal demo notice"
      className="fixed top-0 inset-x-0 z-[60] h-[var(--demo-bar-h)] bg-[#141414] border-b border-[#C8FF00]/70 px-3 sm:px-6 flex items-center justify-center"
    >
      <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.06em] sm:tracking-[0.12em] text-white text-center leading-tight flex items-center justify-center gap-1.5 sm:gap-2 min-w-0 truncate">
        <Info className="w-3.5 h-3.5 text-[#C8FF00] shrink-0" aria-hidden="true" />
        <span className="truncate">
          <span className="text-[#C8FF00]">Proposal Demo Only</span>
          <span className="hidden sm:inline">
            {' '}
            — Strictly for proposal review. Do not use it for any other purpose.
          </span>
          <span className="sm:hidden"> — Not for any other use.</span>
        </span>
      </p>
    </div>
  );
}
