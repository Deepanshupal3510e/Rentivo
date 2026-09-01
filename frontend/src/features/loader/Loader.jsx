import React from "react";
import "./loader.css";
import logo from "../../assets/logos/brand_logo.png"

const Loader = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white">
      
      <div className="flex flex-col items-center">

        {/* Logo */}
        <div className="relative">
          <img
            src={logo}
            alt="Rentivo"
            className="w-[150px] h-[150px] object-contain animate-rentivo-logo"
          />

          {/* Subtle glow */}
          <div className="absolute inset-0 -z-10 rounded-full bg-[#5420ff]/10 blur-2xl animate-rentivo-glow" />
        </div>


        {/* Tagline */}
        <p
          className="
            mt-2
            text-[12px]
            font-medium
            tracking-[2px]
            text-gray-400
          "
        >
          RENT SMART · LIVE BETTER
        </p>

        {/* Loading */}
        <div
          className="
            mt-7
            h-[3px]
            w-[130px]
            overflow-hidden
            rounded-full
            bg-gray-100
          "
        >
          <div className="h-full w-[45%] rounded-full bg-gradient-to-r from-[#5420ff] to-[#9c6cff] animate-rentivo-progress" />
        </div>

      </div>
    </div>
  );
};

export default Loader;