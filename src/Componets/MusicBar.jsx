import React, { useState, useRef, useEffect } from "react";

const MusicBar = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Attempt to autoplay on mount
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((error) => {
          // Browsers usually block autoplay until the user interacts with the page
          console.log("Autoplay blocked by browser. User interaction required.", error);
        });
    }
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div
      onClick={togglePlay}
      style={{
        position: "fixed",
        top: "1rem",
        right: "1rem",
        zIndex: 9999,
        display: "flex",
        alignItems: "flex-end",
        gap: "3px",
        height: "24px",     // Increased slightly to accommodate full heights cleanly
        cursor: "pointer", 
        padding: "6px",    
      }}
      title={isPlaying ? "Pause Music" : "Play Music"}
    >
      {/* Injecting keyframes globally so React can reference them */}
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
        { delay: "0s", duration: "0.7s", defaultHeight: "14px" },
        { delay: "0.15s", duration: "0.85s", defaultHeight: "18px" },
        { delay: "0.05s", duration: "0.65s", defaultHeight: "22px" },
        { delay: "0.3s", duration: "0.95s", defaultHeight: "16px" },
        { delay: "0.1s", duration: "0.75s", defaultHeight: "12px" },
      ].map((bar, i) => (
        <div
          key={i}
          style={{
            width: "3px",
            // Give them their maximum height right away
            height: bar.defaultHeight,
            borderRadius: "1.5px",
            background: "#ffffff",
            animationName: "musicBarBounce",
            animationTimingFunction: "ease-in-out",
            animationIterationCount: "infinite",
            animationDirection: "alternate",
            animationDelay: bar.delay,
            animationDuration: bar.duration,
            transformOrigin: "bottom",
            animationPlayState: isPlaying ? "running" : "paused", 
            // If paused, ensure it resets to full size instead of shrinking to a dot
            transform: isPlaying ? undefined : "scaleY(1)",
            transition: "transform 0.3s ease",
          }}
        />
      ))}
    </div>
  );
};

export default MusicBar;