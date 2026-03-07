import { InteractiveNebulaShader } from "@/components/ui/liquid-shader";
import { GrainCanvas } from "@/components/ui/grain-canvas";
import localFont from "next/font/local";

const clashDisplay = localFont({
  src: "../public/ClashDisplay-Variable.ttf",
  variable: "--font-clash-display",
});

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <InteractiveNebulaShader />
      <GrainCanvas />
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <h1 
            className={`${clashDisplay.className} text-center text-7xl  text-[#ffffff] md:text-9xl`}
            // style={{
            //   textShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000, 0 0 40px rgba(255,0,0,0.8)'
            // }}
          >
            Fuzail Ahmed
          </h1>
          <p className={`${clashDisplay.className} text-center text-2xl font-thin tracking-widest text-[#ffffff] opacity-80 md:text-3xl`}>
            coming soon 
          </p>
        </div>
      </div>
    </main>
  );
}
