import React from "react";
import { Assets } from "../assets/Assets";

const Slider = () => {
  return (
    <div className="relative w-screen h-[50vh] overflow-hidden">
      {/* Background Video */}
      <video
        src={Assets.rain}
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      />

      {/* Overlay Content */}
      <div className="absolute inset-0 flex items-center justify-center px-6 md:px-16 bg-black/40">
        <div className="text-white max-w-3xl text-center">
          <h1 className="ibm-plex-serif-medium text-2xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-relaxed">
            Kickstart your career in Printing Technology
          </h1>
          <p className="text-base sm:text-lg lg:text-xl">
            No matter who you are, you have a place here. Explore guides, join discussions, 
            find suppliers, or get mentorship.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Slider;
