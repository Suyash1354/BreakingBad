import React from "react";
import Timeline from "./Componets/Timeline";
import useLenis from "./Componets/useLenis";
import Loader from "./Componets/Loader";
import { LoadingProvider, useLoading } from "./context/LoadingContext";

const MainAppContent = () => {
  const { isLoading, progress } = useLoading();

  // Activate your custom Lenis Hook setup
  useLenis();

  return (
    <div className="w-full min-h-screen relative bg-black">
      {/* Dynamic Loader Wrapper */}
      {isLoading && <Loader progress={progress} />}
      
      {/* Timeline renders perfectly underneath */}
      <Timeline />
    </div>
  );
};

const App = () => {
  return (
    <LoadingProvider>
      <MainAppContent />
    </LoadingProvider>
  );
};

export default App;