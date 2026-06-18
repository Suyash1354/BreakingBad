import React from "react";

const Loader = ({ progress }) => {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black select-none">
      <div className="text-center px-4">
        {/* Animated Quote - Scaled down */}
        <h1 className="text-white text-lg md:text-xl font-[ClashDisplay-Light] tracking-widest mb-4 uppercase animate-pulse">
          I am the one who knocks
        </h1>
        
        {/* Outer Progress track - Made narrower and thinner */}
        <div className="w-40 h-[1.5px] bg-neutral-800 rounded-full overflow-hidden mx-auto">
          {/* Inner Fill bar */}
          <div 
            className="h-full bg-white transition-all duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Counter readout - Reduced spacing */}
        <p className="text-neutral-500 text-[10px] font-[Quatera-Italic] mt-1.5 tracking-[0.2em]">
          {Math.round(progress)}% COOKING
        </p>
      </div>
    </div>
  );
};

export default Loader;