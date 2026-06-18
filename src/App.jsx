import React from "react";
import Scene1 from "./Scenes/Scene1";
import Scene2 from "./Scenes/Scene2";
import { useRef } from "react";

const App = () => {

  return (
    <div  className="w-full min-h-screen relative">
      <Scene1 />
      <Scene2 />
    </div>
  );
};

export default App;
