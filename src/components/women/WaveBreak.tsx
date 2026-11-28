import Image from "next/image";
import { CurvedMarquee } from "@/components/ui/CurvedMarquee";
import { Parallax } from "@/components/ui/Parallax";
import { womenServices } from "@/content/women";
import { cut } from "@/lib/images";

/**
 * Breather between the two pinned sections: the service names riding a wave
 * (it speeds up with the scroll), with a cut-out drifting past at each end.
 */
export function WaveBreak() {
  return (
    <div className="relative z-10 overflow-x-clip bg-cream-200 pb-[1vw] pt-[4vw] text-emerald-800 lg:pt-[1.5vw]">
      <CurvedMarquee words={womenServices.map((service) => service.name.replace(" Makeup", ""))} />
      <Parallax
        distance={70}
        rotate={10}
        className="pointer-events-none absolute -left-[4vw] top-[18%] w-[22vw] lg:left-[1.5vw] lg:top-[28%] lg:w-[11.5vw]"
      >
        <Image
          src={cut.eyeshadowPalette}
          alt=""
          quality={85}
          sizes="(min-width: 1024px) 12vw, 22vw"
          className="h-auto w-full -rotate-[10deg] drop-shadow-[0_22px_26px_rgba(2,18,13,0.3)]"
        />
      </Parallax>
      <Parallax
        distance={-90}
        rotate={-12}
        className="pointer-events-none absolute -right-[6vw] bottom-[2%] w-[26vw] lg:-right-[3vw] lg:w-[15vw]"
      >
        <Image
          src={cut.lipstickRed}
          alt=""
          sizes="(min-width: 1024px) 15vw, 26vw"
          className="h-auto w-full -rotate-[20deg] drop-shadow-[0_22px_26px_rgba(2,18,13,0.3)]"
        />
      </Parallax>
    </div>
  );
}
