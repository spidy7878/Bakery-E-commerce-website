"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import FeaturedProducts from "../components/FeaturedProducts";
import Categories from "../components/Categories";
import Testimonials from "../components/Testimonials";
import CTABanner from "../components/CTABanner";
import Footer from "../components/Footer";

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scriptsLoaded, setScriptsLoaded] = useState({
    gsap: false,
    scrollTrigger: false,
  });

  // GSAP Animation Logic
  useEffect(() => {
    if (
      !scriptsLoaded.gsap ||
      !scriptsLoaded.scrollTrigger ||
      !canvasRef.current ||
      !wrapperRef.current
    )
      return;

    // @ts-ignore
    const gsap = window.gsap;
    // @ts-ignore
    const ScrollTrigger = window.ScrollTrigger;

    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const frameCount = 40;
    const currentFrame = (index: number) =>
      `/cookies/ezgif-frame-${(index + 1).toString().padStart(3, "0")}.png`;

    const images: HTMLImageElement[] = [];
    const cookieState = { frame: 0 };

    // Render
    const render = (index: number) => {
      if (!canvas || !ctx) return;
      if (index < 0) index = 0;
      if (index >= frameCount) index = frameCount - 1;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const img = images[index];
      if (img && img.complete) {
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);

        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;

        ctx.drawImage(
          img,
          0,
          0,
          img.width,
          img.height,
          centerShift_x,
          centerShift_y,
          img.width * ratio,
          img.height * ratio
        );
      }
    };

    // Resize
    const resizeCanvas = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render(Math.round(cookieState.frame));
    };
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Preload
    let imagesLoaded = 0;
    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      img.onload = () => {
        imagesLoaded++;
        if (imagesLoaded === 1) render(0);
      };
      images.push(img);
    }

    // Main Timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapperRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      },
    });

    // 1. Frame Animation
    tl.to(
      cookieState,
      {
        frame: frameCount - 1,
        ease: "none",
        duration: 10,
        onUpdate: () => render(Math.round(cookieState.frame)),
      },
      0
    );

    // 2. Text Animations (staggered)
    // Section 1: Hero (0-20%)
    tl.to(
      "#content-1",
      { opacity: 0, y: -50, duration: 1.5, ease: "power2.in" },
      0
    );

    // Section 2: Precision (20-40%)
    tl.fromTo(
      "#content-2",
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
      2
    );
    tl.to(
      "#content-2",
      { opacity: 0, y: -50, duration: 1, ease: "power2.in" },
      4
    );

    // Section 3: Texture (55-75%)
    tl.fromTo(
      "#content-3",
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
      5.5
    );
    tl.to(
      "#content-3",
      { opacity: 0, y: -50, duration: 1, ease: "power2.in" },
      7.5
    );

    // Section 4: CTA (85-100%)
    tl.fromTo(
      "#content-4",
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
      8.5
    );

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      ScrollTrigger.getAll().forEach((t: any) => t.kill());
    };
  }, [scriptsLoaded]);

  return (
    <>
      <Script
        src="https://cdn.tailwindcss.com"
        strategy="beforeInteractive"
        onLoad={() => {
          // @ts-ignore
          if (window.tailwind) {
            // @ts-ignore
            window.tailwind.config = {
              theme: {
                extend: {
                  colors: { warmBlack: "#0b0a09", warmGold: "#f5d28c" },
                  fontFamily: {
                    playfair: ["Playfair Display", "serif"],
                    inter: ["Inter", "sans-serif"],
                  },
                },
              },
            };
          }
        }}
      />
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"
        strategy="afterInteractive"
        onLoad={() => setScriptsLoaded((prev) => ({ ...prev, gsap: true }))}
      />
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"
        strategy="afterInteractive"
        onLoad={() =>
          setScriptsLoaded((prev) => ({ ...prev, scrollTrigger: true }))
        }
      />

      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap"
      />

      <style jsx global>{`
        body {
          background-color: #0b0a09;
          overflow-x: hidden;
          margin: 0;
          padding: 0;
        }
        .glass-panel {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(16px) saturate(180%);
          -webkit-backdrop-filter: blur(16px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
          position: relative;
          overflow: hidden;
        }
        .glass-panel::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 100%);
            z-index: -1;
            pointer-events: none;
        }
        .hero-title {
            background: linear-gradient(to bottom, #ffffff 0%, #e0e0e0 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 0 20px rgba(245, 210, 140, 0.3));
        }
        .text-shadow-glow {
          text-shadow: 0 0 25px rgba(245, 210, 140, 0.2);
        }
        .overlay-section {
          position: fixed;
          width: 100%;
          height: 100vh;
          top: 0;
          left: 0;
          display: flex;
          pointer-events: none;
          z-index: 20;
        }
      `}</style>

      <div className="relative min-h-screen text-white font-inter">
        {/* Fixed Canvas */}
        <div className="fixed top-0 left-0 w-full h-screen z-0">
          <canvas
            ref={canvasRef}
            className="block w-full h-full object-cover"
          />
        </div>

        {/* Scroll Wrapper */}
        <div
          ref={wrapperRef}
          className="relative z-10"
          style={{ height: "500vh" }}
        >
          {/* Section 1: Hero (Center) */}
          <div
            className="overlay-section items-center justify-center flex-col"
            id="section-1"
          >
            <div
              id="content-1"
              className="glass-panel p-16 md:p-24 rounded-3xl text-center pointer-events-auto border-t border-white/20"
            >
              <div className="mb-6">
                  <span className="text-warmGold text-sm tracking-[0.4em] uppercase font-medium border-b border-warmGold/30 pb-2">Est. 2024</span>
              </div>
              <h1 className="hero-title font-playfair text-7xl md:text-9xl font-bold mb-6 tracking-tight">
                CRUMBLISS
              </h1>
              <p className="text-xl md:text-3xl text-warmGold/90 font-light tracking-wide italic">
                Freshly Baked Happiness
              </p>
            </div>
            
            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce opacity-70">
                <span className="text-xs tracking-widest text-warmGold mb-2 uppercase">Scroll to Taste</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-warmGold to-transparent"></div>
            </div>
          </div>

          {/* Section 2: Precision (Bottom Left) */}
          <div
            className="overlay-section items-end justify-start p-8 md:p-24"
            id="section-2"
          >
            <div
              id="content-2"
              className="glass-panel p-10 rounded-xl max-w-lg pointer-events-auto opacity-0 translate-y-8"
            >
              <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4 text-warmGold">
                Crafted with Precision
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed font-light">
                Premium Ingredients Only. Sourced from the finest suppliers to
                ensure every bite is perfection.
              </p>
            </div>
          </div>

          {/* Section 3: Texture (Bottom Right) */}
          <div
            className="overlay-section items-end justify-end p-8 md:p-24"
            id="section-3"
          >
            <div
              id="content-3"
              className="glass-panel p-10 rounded-xl max-w-lg text-right pointer-events-auto opacity-0 translate-y-8"
            >
              <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4 text-warmGold">
                Melt-in-Mouth Texture
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed font-light">
                Baked Fresh Daily. Our signature slow-baking process creates an
                unforgettable texture that defies gravity.
              </p>
            </div>
          </div>

          {/* Section 4: CTA (Center) */}
          <div
            className="overlay-section items-center justify-center"
            id="section-4"
          >
            <div
              id="content-4"
              className="glass-panel p-16 rounded-3xl text-center flex flex-col items-center pointer-events-auto opacity-0 translate-y-8"
            >
              <h2 className="font-playfair text-5xl md:text-7xl font-bold mb-8 text-white text-shadow-glow">
                Taste the Luxury
              </h2>
              <button
                onClick={() => alert("Order placed!")}
                className="bg-gradient-to-r from-warmGold to-[#d4af37] text-warmBlack font-playfair font-bold text-xl px-12 py-4 rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_10px_40px_rgba(245,210,140,0.3)] uppercase tracking-wider cursor-pointer"
              >
                Shop Now
              </button>
            </div>
          </div>
        </div>

        {/* Other Components Section - Pushed below the scroll wrapper */}
        <div className="relative z-30 bg-[#0b0a09]">
            <FeaturedProducts />
            <Categories />
            <Testimonials />
            <CTABanner />
            <Footer />
        </div>

      </div>
    </>
  );
}
