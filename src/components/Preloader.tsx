import React, { useEffect, useState } from 'react';
import { CLIENT_PROFILE } from '../data/proposalData';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(12);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setProgress(68), 160);
    const t2 = window.setTimeout(() => setProgress(100), 460);
    const t3 = window.setTimeout(() => setFading(true), 680);
    const t4 = window.setTimeout(() => onComplete(), 860);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <div
      data-testid="branded-preloader"
      data-cursor-theme="dark"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#093B32] px-6 text-[#FAF8F4] transition-opacity duration-300 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex w-full max-w-sm flex-col items-center text-center">
        <img
          src="./assets/brand/rex-media-logo-light.png"
          alt="Rex Media"
          className="h-10 w-auto object-contain sm:h-12"
        />
        <p className="mt-5 font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#E5C6A0]">
          {CLIENT_PROFILE.brandName} · Commercial Growth Proposal
        </p>

        <div className="mt-6 h-[2px] w-56 overflow-hidden bg-[#FAF8F4]/15">
          <div
            className="h-full bg-[#FFCA28] transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};
