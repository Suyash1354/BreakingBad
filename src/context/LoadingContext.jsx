import React, { createContext, useContext, useState, useEffect } from "react";

const LoadingContext = createContext({ isLoading: true, progress: 0 });

export const LoadingProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Find all images declared across your scene elements
    const images = Array.from(document.querySelectorAll("img"));
    
    if (images.length === 0) {
      setProgress(100);
      setIsLoading(false);
      return;
    }

    let loadedCount = 0;
    const totalImages = images.length;

    const updateProgress = () => {
      loadedCount++;
      const currentProgress = (loadedCount / totalImages) * 100;
      setProgress(currentProgress);

      if (loadedCount >= totalImages) {
        // Subtle delay for a smooth fade transition instead of an abrupt snap
        setTimeout(() => setIsLoading(false), 400);
      }
    };

    images.forEach((img) => {
      if (img.complete) {
        updateProgress();
      } else {
        img.addEventListener("load", updateProgress);
        img.addEventListener("error", updateProgress); // count errors to avoid freezing
      }
    });

    return () => {
      images.forEach((img) => {
        img.removeEventListener("load", updateProgress);
        img.removeEventListener("error", updateProgress);
      });
    };
  }, []);

  return (
    <LoadingContext.Provider value={{ isLoading, progress }}>
      {children}
    </LoadingContext.Provider>
  );
};

export const useLoading = () => useContext(LoadingContext);