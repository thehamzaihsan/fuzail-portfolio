import { InteractiveNebulaShader } from "@/components/ui/liquid-shader";
import { GrainCanvas } from "@/components/ui/grain-canvas";
import { GooeyText } from "@/components/ui/gooey-text-morphing";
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
        <div className="flex flex-col items-center gap-3">
          <h1 
            className={`${clashDisplay.className} text-center text-5xl  text-[#ffffff] md:text-5xl`}
            // style={{f
            //   textShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000, 0 0 40px rgba(255,0,0,0.8)'
            // }}
          >
            Fuzail Ahmed
          </h1>
          <GooeyText 
            texts={["3D Modeling", "3D Designer", "Environment Design", "VFX", "Blender Enthusiast"]}
            morphTime={1.2}
            cooldownTime={1.2}
            className="h-28 md:h-32"
            textClassName={`${clashDisplay.className} text-center text-7xl text-[#ffffff] leading-none md:text-7xl`}
          />
        </div>
      </div>
    </main>
  );
}
