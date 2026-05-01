/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useMotionTemplate, useScroll, useTransform, useAnimationFrame, useMotionValue } from 'motion/react';
import { useRef } from 'react';
import { ReactLenis } from 'lenis/react';
import OrbitImages from './components/OrbitImages';

// Path for the video asset in the public folder
const videoUrl = "video_675307_1777561818.mp4";

const orbitImagesData = [
  "https://res.cloudinary.com/daklr2whx/image/upload/v1776966860/202604232047_gxyqne.jpg",
  "https://res.cloudinary.com/daklr2whx/image/upload/v1776966856/202604232052_ihyslg.jpg",
  "https://res.cloudinary.com/daklr2whx/image/upload/v1776966299/15112343_tuzrbg.jpg",
  "https://res.cloudinary.com/daklr2whx/image/upload/v1776966299/202604232043_vhb6u9.jpg",
  "https://res.cloudinary.com/daklr2whx/image/upload/v1776967124/02604232058_nh1qd1.jpg",
  "https://res.cloudinary.com/daklr2whx/image/upload/v1776967611/202604232105_lv3fhp.jpg",
];

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const rx = useTransform(scrollYProgress, [0, 0.08, 1], ["0%", "55%", "55%"]);
  const ry = useTransform(scrollYProgress, [0, 0.08, 1], ["0%", "55%", "55%"]);
  const clipPath = useMotionTemplate`ellipse(${rx} ${ry} at 50% 50%)`;

  const textOpacity = useTransform(scrollYProgress, [0.03, 0.08, 0.15, 0.22, 0.90, 0.98, 1], [0, 1, 1, 0, 0, 1, 1]);
  const textBlurVal = useTransform(scrollYProgress, [0.03, 0.08, 0.15, 0.22, 0.90, 0.98, 1], [15, 0, 0, 15, 15, 0, 0]);
  const filterText = useMotionTemplate`blur(${textBlurVal}px)`;
  const yElement = useTransform(scrollYProgress, [0.03, 0.08, 0.15, 0.22, 0.90, 0.98, 1], [20, 0, 0, 20, 20, 0, 0]);

  // Sequential reveal transforms
  const titleOpacity = useTransform(scrollYProgress, [0.02, 0.06, 0.18, 0.24], [0, 1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0.02, 0.06, 0.18, 0.24], [30, 0, 0, 30]);
  const titleScale = useTransform(scrollYProgress, [0.02, 0.06, 0.18, 0.24], [0.95, 1, 1, 0.95]);
  const titleRotate = useTransform(scrollYProgress, [0.02, 0.06, 0.18, 0.24], [-2, 0, 0, 2]);

  const subtitleOpacity = useTransform(scrollYProgress, [0.04, 0.08, 0.20, 0.26], [0, 1, 1, 0]);
  const subtitleY = useTransform(scrollYProgress, [0.04, 0.08, 0.20, 0.26], [30, 0, 0, 30]);
  const subtitleScale = useTransform(scrollYProgress, [0.04, 0.08, 0.20, 0.26], [0.9, 1, 1, 0.9]);

  const topRightOpacity = useTransform(scrollYProgress, [0.06, 0.10, 0.22, 0.28], [0, 1, 1, 0]);
  const topRightYBase = useTransform(scrollYProgress, [0.06, 0.10, 0.22, 0.28], [30, 0, 0, 30]);
  const topRightScale = useTransform(scrollYProgress, [0.06, 0.10, 0.22, 0.28], [0.95, 1, 1, 0.95]);

  const bottomLeftOpacity = useTransform(scrollYProgress, [0.08, 0.12, 0.24, 0.30], [0, 1, 1, 0]);
  const bottomLeftYBase = useTransform(scrollYProgress, [0.08, 0.12, 0.24, 0.30], [30, 0, 0, 30]);
  const bottomLeftScale = useTransform(scrollYProgress, [0.08, 0.12, 0.24, 0.30], [0.95, 1, 1, 0.95]);

  const bottomParagraphOpacity = useTransform(scrollYProgress, [0.10, 0.14, 0.26, 0.32], [0, 1, 1, 0]);
  const bottomParagraphYBase = useTransform(scrollYProgress, [0.10, 0.14, 0.26, 0.32], [30, 0, 0, 30]);
  const bottomParagraphScale = useTransform(scrollYProgress, [0.10, 0.14, 0.26, 0.32], [0.98, 1, 1, 0.98]);

  // Parallax transforms
  const videoY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const headerParallax = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const leftOverlayParallax = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const rightOverlayParallax = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const bottomParallax = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const targetRadius = 650;
  
  const orbitItemSize = useTransform(scrollYProgress, [0.15, 0.25, 0.85, 0.95, 1], [80, 520, 520, 80, 80]);
  const orbitRx = useTransform(scrollYProgress,       [0.15, 0.25, 0.85, 0.95, 1], [330, targetRadius, targetRadius, 330, 330]);
  const orbitRy = useTransform(scrollYProgress,       [0.15, 0.25, 0.85, 0.95, 1], [140, targetRadius, targetRadius, 140, 140]);
  const orbitRotation = useTransform(scrollYProgress, [0.15, 0.25, 0.85, 0.95, 1], [-15, 0, 0, -15, -15]);
  const orbitTx = useTransform(scrollYProgress,       [0.15, 0.25, 0.85, 0.95, 1], [0, -targetRadius, -targetRadius, 0, 0]);
  const focusStrength = useTransform(scrollYProgress, [0.15, 0.25, 0.85, 0.95, 1], [0, 1, 1, 0, 0]);

  const orbitProgress = useMotionValue(0);
  const prevScroll = useRef(0);

  useAnimationFrame((_time, delta) => {
     const pos = scrollYProgress.get();
     const scrollDelta = pos - prevScroll.current;
     prevScroll.current = pos;

     let frameSpeed = 0;
     if (pos > 0.15 && pos < 0.85) {
        frameSpeed = (scrollDelta * 200); 
     } else {
        frameSpeed = (delta / 1000) * 2.5; 
     }

     orbitProgress.set(orbitProgress.get() + frameSpeed);
  });

  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
      <div ref={containerRef} className="relative w-full h-[600vh] bg-black">
      <div className="sticky top-0 w-full h-screen overflow-hidden text-white bg-black">
        
        <div className="absolute inset-0 z-0 overflow-hidden bg-black">
          <motion.div 
            className="w-full h-full will-change-transform"
            style={{ 
              y: videoY, 
              scale: 2.0,
              filter: "grayscale(0.2) brightness(0.75)",
              translateZ: 0 
            }}
          >
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              preload="auto"
              className="w-full h-full object-cover"
            >
              <source src={videoUrl} type="video/mp4" />
            </video>
          </motion.div>
        </div>

        <div className="absolute inset-0 bg-black/10 z-0"></div>

        <motion.div 
          className="absolute z-20 flex items-center justify-center overflow-hidden"
          style={{ clipPath, rotate: -15, width: '200vw', height: '200vh', left: '-50vw', top: '-50vh' }}
        >
          <div className="absolute inset-0 bg-white" />
          <div className="relative flex flex-col items-center justify-center font-serif text-black" style={{ width: '100vw', height: '100vh', transform: 'rotate(15deg)' }}>
            <motion.div className="w-[90vw] max-w-[1200px] aspect-square relative z-0">
              <OrbitImages
                images={orbitImagesData}
                shape="ellipse"
                direction="normal"
                duration={40}
                fill={true}
                showPath={false}
                responsive={true}
                baseWidth={1400}
                progressOverride={orbitProgress}
                radiusXOverride={orbitRx}
                radiusYOverride={orbitRy}
                itemSizeOverride={orbitItemSize}
                rotationOverride={orbitRotation}
                translateXOverride={orbitTx}
                focusStrength={focusStrength}
              />
            </motion.div>
          </div>
        </motion.div>

        <div className="absolute inset-0 z-[60] pointer-events-none">
            <div className="absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50">
              <motion.div 
                className="flex flex-col items-center whitespace-nowrap pointer-events-auto"
                style={{ 
                  filter: filterText, 
                  opacity: titleOpacity, 
                  WebkitFontSmoothing: 'antialiased', 
                  WebkitBackfaceVisibility: 'hidden', 
                  y: useTransform(() => titleY.get() + headerParallax.get()),
                  scale: titleScale,
                  rotate: titleRotate,
                  transform: 'translateZ(0)' 
                }}
              >
                <div className="flex items-baseline text-black leading-none mb-1">
                  <span className="font-display text-[45px] md:text-[60px] tracking-tight text-black">M</span>
                  <span className="font-serif text-[45px] md:text-[55px] tracking-tight text-black">aster the Elements</span>
                </div>
                <motion.span 
                  className="font-script text-[32px] md:text-[42px] tracking-tight text-black mt-[-10px]"
                  style={{ opacity: subtitleOpacity, y: subtitleY, scale: subtitleScale }}
                >
                  embrace the legacy
                </motion.span>
              </motion.div>
            </div>


            <motion.div 
              className="absolute top-32 right-[calc(6vw+150px)] md:right-[214px] flex flex-col items-start text-left pointer-events-auto cursor-text"
              style={{ 
                y: useTransform(() => topRightYBase.get() + rightOverlayParallax.get()), 
                filter: filterText, 
                opacity: topRightOpacity,
                scale: topRightScale
              }}
            >
              <div className="relative">
                <span className="font-display text-[40px] leading-none mb-3 text-black">2K26</span>
                <span className="absolute -top-6 -right-12 font-hand text-[12px] text-zinc-500 rotate-12">New Era</span>
              </div>
              <span className="font-serif text-[14px] uppercase tracking-[0.2em] text-black leading-[20px] text-left">
                JOIN AN EXCLUSIVE<br />Nautical Experience
              </span>
            </motion.div>


            <motion.div 
              className="absolute bottom-8 left-8 md:bottom-16 md:left-16 flex flex-col items-start text-black pointer-events-auto cursor-text"
              style={{ 
                y: useTransform(() => bottomLeftYBase.get() + leftOverlayParallax.get()), 
                filter: filterText, 
                opacity: bottomLeftOpacity,
                scale: bottomLeftScale
              }}
            >
              <span className="font-display text-[40px] leading-none mb-1 text-black">0651</span>
              <span className="font-serif text-[14px] uppercase tracking-[0.2em] text-black">LIMITED RELEASE</span>
            </motion.div>


            <motion.div 
              className="absolute bottom-16 right-[6vw] md:right-[10vw] flex flex-col items-start z-10 pointer-events-auto"
              style={{ 
                y: useTransform(() => bottomParagraphYBase.get() + bottomParallax.get()), 
                opacity: bottomParagraphOpacity,
                scale: bottomParagraphScale
              }}
            >
              <motion.p 
                className="font-serif text-[15px] uppercase tracking-[0.15em] text-black leading-[22px] mb-6 text-left w-[280px] cursor-text"
                style={{ filter: filterText }}
              >
                JOIN AN EXCLUSIVE COMMUNITY OF MODERN SAILORS. CRAFTED FOR THE BOLD.
              </motion.p>
              <motion.div className="flex gap-0 pointer-events-auto items-center" style={{ y: yElement, filter: filterText, opacity: textOpacity }}>
                <button className="bg-black hover:bg-zinc-800 transition-all duration-300 transform hover:scale-105 text-white rounded-[40px] px-8 py-3.5 font-display tracking-[0.1em] uppercase text-[12px] md:text-[14px] z-10 shadow-lg">
                  EXPLORE SERIES
                </button>
                <button className="bg-black hover:bg-zinc-800 transition-all duration-300 w-[46px] h-[46px] flex items-center justify-center rounded-[50%] text-white -ml-2 z-0 shadow-lg">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="ml-1">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </motion.div>
            </motion.div>
        </div>


        <motion.header 
          className="fixed top-0 left-0 w-full p-6 md:p-10 flex justify-end items-start z-[100] pointer-events-none"
          style={{ opacity: textOpacity, filter: filterText }}
        >
          <button className="group relative flex items-center justify-center w-[72px] h-[44px] hover:scale-105 transition-transform duration-300 cursor-pointer pointer-events-auto" aria-label="Menu">
            <div className="absolute inset-0 bg-black rounded-[50%] -rotate-15 group-hover:bg-zinc-800 transition-colors"></div>
            <svg className="relative z-10" width="24" height="10" viewBox="0 0 24 10" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1H23M1 9H23" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </motion.header>


      </div>
    </div>
    </ReactLenis>
  );
}

