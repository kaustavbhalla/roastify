import { GridScan } from "@/components/GridScan";
import Image from "next/image";
import NavBar from "@/components/NavBar";
import ColourfulText from "@/components/ui/colourful-text";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { RainbowButton } from "@/components/ui/rainbow-button"
import { ShimmerButton } from "@/components/ui/shimmer-button";

export default function Home() {
  return (
    <div className="relative bg-[#070010] w-full h-screen overflow-hidden">

      {/* Background */}
      <GridScan />

      {/* Nav overlay */}
      <div className="absolute top-0 left-0 w-full flex justify-center mt-6 z-50">
        <NavBar  />
      </div>

      {/* Main Content */}
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
        <div className="text-center space-y-6">
          <div className="text-4xl md:text-7xl font-bold text-white">
            Welcome to <ColourfulText text="Roastify" />
          </div>
          
          <div className="text-white text-xl md:text-2xl">
            <TextGenerateEffect 
              words="Get roasted based on your Spotify listening history!"
              className="font-light tracking-wide"
            />
          </div>
          
          {/* Call to Action */}
          <div className="pointer-events-auto flex flex-row items-center text-center justify-center gap-5">
            
            <ShimmerButton className="">Scroll Further</ShimmerButton>
            <a href="/login">
            <RainbowButton className="!bg-gradient-to-r !from-white !to-gray-100 hover:!from-gray-50 hover:!to-gray-200 !text-black !border !border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 !px-6 !py-3 !text-base !h-10">
              Explore More
            </RainbowButton>
            </a>
          </div>

        </div>
      </div>

    </div>
  );
}