import Image from "@node_modules/next/image";
import Link from "next/link";

export default function NewHero() {
  return (
    <>
<div className="relative w-full min-h-screen text-white font-sans overflow-hidden flex flex-col justify-end p-8 md:p-16 lg:py-24 lg:px-16 select-none">
      <img
        src="/images/alphastack-background.png"
        alt="background"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* Main Content Area */}
      <div className="relative z-10 max-w-xl flex flex-col gap-6 tracking-wide">
        
        {/* Top Small Red Label */}
        <div className="text-[9px] md:text-xs font-bold text-[#c92a2a] uppercase tracking-[0.25em]">
          Laboratory Sound Processor
        </div>

        {/* Bold Headline */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase leading-tight font-mono tracking-tight text-neutral-100">
          Transducing<br />
          Pure Reality.
        </h1>

        {/* Descriptive Paragraph */}
        <p className="text-xs md:text-sm text-neutral-400 font-light leading-relaxed max-w-md">
          Engineered in Berlin for the world's most demanding acoustic environments. 
          No coloration. No compromise.
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 mt-4 font-mono text-[11px] md:text-xs tracking-widest uppercase">
          
          {/* Primary Filled Button */}
          <Link href='/category'>
          <button className="bg-neutral-100 text-black px-6 py-3 font-bold hover:bg-neutral-200 transition-colors duration-200 cursor-pointer">
            Explore System
          </button>
          </Link>

          {/* Secondary Bordered Button */}
             <Link href='/category'>
          <button className="border border-neutral-600 text-neutral-300 px-6 py-3 hover:bg-white/5 hover:border-neutral-400 transition-all duration-200 cursor-pointer">
            Specifications
          </button>
          </Link>
          
        </div>
      </div>
    </div>
    
   
   
     </>
  );
}