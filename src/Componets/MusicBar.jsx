import React, { useState, useRef } from "react";

const MusicBar = () => {
  // Start with music paused (false) so it waits for the first explicit user click
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((error) => {
        console.error("Playback failed:", error);
      });
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div
      onClick={togglePlay}
      className="fixed top-4 right-4 z-[9999] flex items-end cursor-pointer p-1.5 h-6 lg:h-8 gap-[2px] lg:gap-[3px]"
      title={isPlaying ? "Pause Music" : "Play Music"}
    >
      <style>
        {`
          @keyframes musicBarBounce {
            0% { transform: scaleY(0.2); }
            100% { transform: scaleY(1); }
          }
        `}
      </style>

      {/* Hidden Audio Element */}
      <audio 
        ref={audioRef} 
        src="/Music/Theme.mp3" 
        loop 
      />

      {[
        { delay: "0s", duration: "0.7s", hClass: "h-2.5 lg:h-3.5" },
        { delay: "0.15s", duration: "0.85s", hClass: "h-3 lg:h-[18px]" },
        { delay: "0.05s", duration: "0.65s", hClass: "h-4 lg:h-[22px]" },
        { delay: "0.3s", duration: "0.95s", hClass: "h-[11px] lg:h-4" },
        { delay: "0.1s", duration: "0.75s", hClass: "h-2 lg:h-3" },
      ].map((bar, i) => (
        <div
          key={i}
          className={`w-[2px] lg:w-[3px] rounded-[1.5px] bg-white ${bar.hClass}`}
          style={{
            animationName: "musicBarBounce",
            animationTimingFunction: "ease-in-out",
            animationIterationCount: "infinite",
            animationDirection: "alternate",
            animationDelay: bar.delay,
            animationDuration: bar.duration,
            transformOrigin: "bottom",
            animationPlayState: isPlaying ? "running" : "paused", 
            transform: isPlaying ? undefined : "scaleY(1)",
            transition: "transform 0.3s ease",
          }}
        />
      ))}
    </div>
  );
};

export default MusicBar;