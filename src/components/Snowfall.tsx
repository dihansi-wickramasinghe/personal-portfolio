
"use client";

import { useEffect, useState } from "react";
import Snowfall from "react-snowfall";

export default function SnowfallEffect() {
  const [dimensions, setDimensions] = useState({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    updateDimensions();

    window.addEventListener("resize", updateDimensions);

    return () => {
      window.removeEventListener("resize", updateDimensions);
    };
  }, []);

  if (!dimensions.width || !dimensions.height) {
    return null;
  }

  return (
    <div className="snowfall-container">
      <Snowfall
        color="#FFFFFF"
        snowflakeCount={140}
        radius={[1, 3]}
        speed={[0.5, 2]}
        wind={[-0.5, 0.5]}
        rotationSpeed={[-0.5, 0.5]}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: `${dimensions.width}px`,
          height: `${dimensions.height}px`,
          pointerEvents: "none",
          zIndex: 9999,
        }}
      />
    </div>
  );
}
