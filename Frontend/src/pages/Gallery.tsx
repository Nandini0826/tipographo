import React from "react";
import { Printer, Layers, Droplet } from "lucide-react"; // icons

const Gallery = () => {
  return (
    <div className="bg-[#061039] text-[#E1F0F5] px-6 md:px-12 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-4">
        Printing Technologies We Empower
      </h1>
      <p className="text-center max-w-3xl mx-auto text-[#C9D6E3] mb-10">
        Welcome to the heart of our mission. Our platform connects minds,
        exchanges knowledge, and uplifts the printing industry — one connection
        at a time. Whether you're stepping in as a beginner or leading as an
        industry veteran, we bring innovation, guidance, and community together.
      </p>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-8">
        {/* Offset Printing */}
        <div className="bg-[#0B1A4A] p-6 rounded-2xl shadow-md hover:shadow-xl transition">
          <div className="flex items-center gap-3 mb-4">
            <Printer className="w-10 h-10 text-yellow-400" />
            <h2 className="text-xl font-semibold">
              Offset Printing: The Backbone of Mass Printing
            </h2>
          </div>
          <p className="text-sm text-[#C9D6E3] mb-4">
            Traditional high-volume printing for books, magazines, newspapers,
            packaging, and marketing materials.
          </p>

          <div className="mb-3">
            <h3 className="font-semibold text-yellow-300">Why it matters?</h3>
            <ul className="list-disc pl-5 text-sm">
              <li>70% of commercial printing worldwide</li>
              <li>Cost-effective for large-scale jobs</li>
              <li>High-quality, consistent results</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-yellow-300">Applications</h3>
            <ul className="list-disc pl-5 text-sm">
              <li>Flyers, posters, brochures</li>
              <li>Business cards</li>
              <li>Packaging</li>
            </ul>
          </div>
        </div>

        {/* Screen Printing */}
        <div className="bg-[#0B1A4A] p-6 rounded-2xl shadow-md hover:shadow-xl transition">
          <div className="flex items-center gap-3 mb-4">
            <Droplet className="w-10 h-10 text-pink-400" />
            <h2 className="text-xl font-semibold">
              Screen Printing: Where Art Meets Fabric
            </h2>
          </div>
          <p className="text-sm text-[#C9D6E3] mb-4">
            Uses stencils (screens) to apply ink on surfaces — dominating textile
            & apparel industries and custom designs.
          </p>

          <div className="mb-3">
            <h3 className="font-semibold text-pink-300">Why it matters?</h3>
            <ul className="list-disc pl-5 text-sm">
              <li>$7.5B global apparel customization market</li>
              <li>Perfect for vivid colors</li>
              <li>Affordable for small businesses</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-pink-300">Applications</h3>
            <ul className="list-disc pl-5 text-sm">
              <li>T-shirts & fabric printing</li>
              <li>Posters & signage</li>
              <li>Glass, ceramics, and plastics</li>
              <li>Stickers & decals</li>
            </ul>
          </div>
        </div>

        {/* 3D Printing */}
        <div className="bg-[#0B1A4A] p-6 rounded-2xl shadow-md hover:shadow-xl transition">
          <div className="flex items-center gap-3 mb-4">
            <Layers className="w-10 h-10 text-green-400" />
            <h2 className="text-xl font-semibold">
              3D Printing: The Future is Now
            </h2>
          </div>
          <p className="text-sm text-[#C9D6E3] mb-4">
            Additive manufacturing builds objects layer by layer, disrupting
            healthcare, education, and manufacturing.
          </p>

          <div className="mb-3">
            <h3 className="font-semibold text-green-300">Why it matters?</h3>
            <ul className="list-disc pl-5 text-sm">
              <li>Revolutionizing industries globally</li>
              <li>Enables rapid prototyping</li>
              <li>Reduces material waste</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-green-300">Applications</h3>
            <ul className="list-disc pl-5 text-sm">
              <li>Product prototypes</li>
              <li>Medical prosthetics</li>
              <li>Architecture models</li>
              <li>Custom tools</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
