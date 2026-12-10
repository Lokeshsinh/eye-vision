
// "use client";

// import { useEffect, useState } from "react";

// // Your existing types

// export type Mode = 0 | 1 | 2 | 3;

// export interface SceneState {
//   mode: Mode;
//   present: number;
//   found: number;
//   total: number;
//   alerts: number;
//   appear: number;
//   replayClock: string;
//   log: LogEntry[];
// }
// export interface EyeVisionProps {
//   mode?: Mode;
//   paused?: boolean;
//   onStateChange?: (state: SceneState) => void;
//   className?: string;
// }

// export default function EyeVisionScene({
//   mode = 0,
//   paused = false,
//   onStateChange,
//   className = "",
// }: EyeVisionProps) {
//   const [stage, setStage] = useState<HTMLDivElement | null>(null);
//   const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null);
//   const [labels, setLabels] = useState<HTMLDivElement | null>(null);

//   const [engine, setEngine] =
//     useState<EyeVisionSceneEngine | null>(null);

//   // Initialize Three.js scene
//   useEffect(() => {
//     if (!stage || !canvas || !labels) return;

//     const scene = new EyeVisionSceneEngine({
//       stage,
//       canvas,
//       labels,
//       paused,
//       onState: onStateChange,
//     });

//     setEngine(scene);

//     return () => {
//       scene.dispose();
//     };
//   }, [stage, canvas, labels]);

//   // Control animation mode through props
//   useEffect(() => {
//     engine?.setMode(mode);
//   }, [engine, mode]);

//   // Play / Pause animation through props
//   useEffect(() => {
//     engine?.setPaused(paused);
//   }, [engine, paused]);

//   // Update state callback without recreating the scene
//   useEffect(() => {
//     engine?.setOnState(onStateChange);
//   }, [engine, onStateChange]);

//   return (
//     <div
//       ref={setStage}
//       className={`relative h-full w-full overflow-hidden ${className}`}
//     >
//       <canvas
//         ref={setCanvas}
//         className="absolute inset-0 h-full w-full"
//       />

//       <div
//         ref={setLabels}
//         className="pointer-events-none absolute inset-0 z-10"
//       />
//     </div>
//   );
// }
