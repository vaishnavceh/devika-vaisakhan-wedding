import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Maximize2, Sparkles, Film } from 'lucide-react';
import { WeddingVideo } from '../data/weddingData';
import { JasmineSprig, AalilaLeaf, OrnamentalDivider } from '../components/KeralaMotifs';

interface SectionProps {
  video?: WeddingVideo;
}

export const SectionMoments: React.FC<SectionProps> = ({ video }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [hasStarted, setHasStarted] = useState<boolean>(false);

  const videoData: WeddingVideo = video || {
    id: 'moments',
    title: 'Moments of Celebration',
    tagline: 'Pranayam • Wedding Film',
    description:
      'A cherished glimpse into the smiles, love, and timeless celebrations leading to the sacred union.',
    videoUrl: '/videos/wedding-moments.mp4',
    posterUrl: '/videos/wedding-moments-poster.jpg',
    durationLabel: '0:50',
  };

  useEffect(() => {
    const handleAmbientAudioPlay = () => {
      const el = videoRef.current;
      if (el && !el.paused && !el.muted) {
        el.pause();
      }
    };

    window.addEventListener('wedding:audio-play', handleAmbientAudioPlay);
    return () => {
      window.removeEventListener('wedding:audio-play', handleAmbientAudioPlay);
    };
  }, []);

  const handleVideoPlayEvent = () => {
    setIsPlaying(true);
    setHasStarted(true);
    const el = videoRef.current;
    if (el && !el.muted) {
      window.dispatchEvent(new CustomEvent('wedding:video-play'));
    }
  };

  const handleVideoPauseOrEnd = () => {
    setIsPlaying(false);
  };

  const handleTogglePlayback = () => {
    const el = videoRef.current;
    if (!el) return;

    if (el.paused || el.ended) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  const handleFullscreen = () => {
    const el = videoRef.current;
    if (!el) return;

    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else {
      const webkitVideo = el as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
      webkitVideo.webkitEnterFullscreen?.();
    }
  };

  return (
    <section
      id="moments"
      className="relative py-20 sm:py-28 px-4 sm:px-8 bg-ivory-100/90 parchment-grain border-t border-gold-500/20"
    >
      <div className="max-w-4xl mx-auto">
        {/* Subtle Decorative Floral Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-10"
        >
          <div className="mb-3">
            <JasmineSprig className="mx-auto" />
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-parchment-100/80 border border-gold-500/30 text-gold-700 text-[11px] font-sans font-semibold tracking-[0.24em] uppercase mb-3 shadow-xs">
            <Sparkles className="w-3 h-3 text-gold-500" />
            <span>{videoData.tagline}</span>
            <Sparkles className="w-3 h-3 text-gold-500" />
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium text-burgundy-800 tracking-tight">
            {videoData.title}
          </h2>

          <p className="font-serif italic text-charcoal-500 text-sm sm:text-base mt-2 max-w-lg mx-auto leading-relaxed">
            {videoData.description}
          </p>

          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-[1px] w-8 bg-gold-500/40" />
            <AalilaLeaf size={16} />
            <div className="h-[1px] w-8 bg-gold-500/40" />
          </div>
        </motion.div>

        {/* Editorial Widescreen Film Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative bg-parchment-50 border border-gold-500/35 rounded-sm deckle-card p-4 sm:p-8 md:p-10 shadow-heirloom text-center overflow-hidden"
        >
          {/* Top & Bottom Kasavu Accent Borders */}
          <div className="absolute top-0 left-0 right-0 kasavu-border opacity-70" />
          <div className="absolute bottom-0 left-0 right-0 kasavu-border opacity-70" />

          {/* Golden Frame for 16:9 Widescreen Video */}
          <div className="relative mx-auto w-full max-w-3xl">
            <div className="relative p-1.5 sm:p-2.5 rounded-2xl bg-gradient-to-b from-gold-400/55 via-gold-500/30 to-burgundy-700/25 shadow-heirloom border border-gold-400/40">
              <div className="relative rounded-xl overflow-hidden bg-charcoal-900 aspect-video w-full">
                <video
                  ref={videoRef}
                  src={videoData.videoUrl}
                  poster={videoData.posterUrl}
                  controls
                  playsInline
                  preload="metadata"
                  onPlay={handleVideoPlayEvent}
                  onPause={handleVideoPauseOrEnd}
                  onEnded={handleVideoPauseOrEnd}
                  aria-label="Dr. Devika Rani P.S. and Vaisakhan M.L. — Pranayam Wedding Film"
                  className="w-full h-full object-cover block"
                />

                {/* Heirloom Play Overlay shown prior to playback */}
                {!hasStarted && !isPlaying && (
                  <button
                    type="button"
                    onClick={handleTogglePlayback}
                    aria-label="Play wedding film"
                    className="group absolute inset-0 z-10 flex flex-col items-center justify-center bg-charcoal-900/25 hover:bg-charcoal-900/15 transition-colors focus:outline-none focus:ring-2 focus:ring-gold-400"
                  >
                    <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-burgundy-800/90 border-2 border-gold-400/90 shadow-gold-glow flex items-center justify-center group-hover:scale-105 group-hover:bg-burgundy-700 transition-all duration-300">
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 text-ivory-50 fill-ivory-50 ml-1" />
                    </span>
                    <span className="mt-3 px-3.5 py-1 rounded-full bg-charcoal-900/75 backdrop-blur-sm border border-gold-400/40 text-ivory-50 text-[11px] font-sans uppercase tracking-[0.2em]">
                      Play Film {videoData.durationLabel ? `• ${videoData.durationLabel}` : ''}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>

          <OrnamentalDivider className="my-6" />

          {/* Film Caption */}
          <div className="mb-5">
            <span className="text-[10px] font-sans font-semibold tracking-[0.22em] uppercase text-gold-700 block mb-1">
              Dr. Devika Rani P.S. &amp; Vaisakhan M.L.
            </span>
            <p className="font-serif italic text-xs sm:text-sm text-charcoal-700">
              Together, a beautiful new chapter begins.
            </p>
          </div>

          {/* Interactive Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
            <button
              type="button"
              onClick={handleTogglePlayback}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-burgundy-700 text-ivory-50 text-xs font-sans font-medium uppercase tracking-[0.14em] hover:bg-burgundy-800 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4 text-gold-400" />
                  <span>Pause Film</span>
                </>
              ) : (
                <>
                  <Film className="w-4 h-4 text-gold-400" />
                  <span>{hasStarted ? 'Resume Film' : 'Watch Film'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleFullscreen}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm border border-gold-500/40 bg-ivory-50 text-burgundy-800 hover:bg-parchment-100 transition-colors text-xs font-sans font-medium uppercase tracking-[0.14em] focus:outline-none"
            >
              <Maximize2 className="w-3.5 h-3.5 text-gold-600" />
              <span>Fullscreen</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SectionMoments;
