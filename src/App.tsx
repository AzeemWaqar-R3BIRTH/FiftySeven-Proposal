import { useCallback, useEffect, useState } from 'react';
import { AdaptiveCursor } from './components/AdaptiveCursor';
import { BookingModal } from './components/BookingModal';
import { EntrancePortal3D } from './components/EntrancePortal3D';
import { Preloader } from './components/Preloader';
import { ProposalChapters } from './components/ProposalChapters';
import { StickyHeader } from './components/StickyHeader';
import { audioEngine } from './utils/audioEngine';
import { shouldBypassIntro } from './utils/divePose';
import { downloadProposalPdf } from './utils/pdfGenerator';

type Stage = 'preloader' | 'entrance' | 'proposal';

export default function App() {
  const [stage, setStage] = useState<Stage>(() => {
    if (typeof window === 'undefined') return 'proposal';
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    return shouldBypassIntro(window.location.search, reduced) ? 'proposal' : 'preloader';
  });

  const [soundEnabled, setSoundEnabled] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      audioEngine.unlockAndSetEnabled(next);
      return next;
    });
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setStage((current) => (current === 'preloader' ? 'entrance' : current));
  }, []);

  const handleEnterProposal = useCallback(() => {
    setStage('proposal');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleReplayEntrance = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setStage('entrance');
  }, []);

  const handleDownloadPdf = useCallback(() => {
    downloadProposalPdf();
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.dataset.stage = stage;
    }
  }, [stage]);

  useEffect(() => {
    return () => {
      audioEngine.stopAmbientPad();
    };
  }, []);

  return (
    <div data-stage={stage} className="min-h-screen bg-[#FAF8F4] text-[#093B32]">
      <AdaptiveCursor />

      {stage === 'preloader' && <Preloader onComplete={handlePreloaderComplete} />}

      {stage === 'entrance' && (
        <EntrancePortal3D
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onEnterProposal={handleEnterProposal}
        />
      )}

      <StickyHeader
        onDownloadPdf={handleDownloadPdf}
        onOpenBooking={() => setBookingOpen(true)}
      />

      <ProposalChapters
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenBooking={() => setBookingOpen(true)}
        onDownloadPdf={handleDownloadPdf}
        onReplayEntrance={handleReplayEntrance}
      />

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
