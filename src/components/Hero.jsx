import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Link } from "react-router-dom";
import Navigation from "./Navigation.jsx";
import heroImage from "../assets/profiles/heroimage.jpeg";

const HERO_WORDS = ["the human", "the story", "the mind", "the person"];

function SubHero() {
  const navRef = useRef(null);
  const ctaRef = useRef(null);
  const heroRef = useRef(null);
  const wordRef = useRef(null);
  const contentRef = useRef(null);
  const footerRef = useRef(null);
  const [wordIndex, setWordIndex] = useState(0);
  const isHoverDevice = window.matchMedia(
    "(hover: hover) and (pointer: fine)",
  ).matches;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const word = wordRef.current;
    if (!word) return;

    const interval = window.setInterval(() => {
      gsap.to(word, {
        yPercent: -110,
        autoAlpha: 0,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          setWordIndex((previous) => (previous + 1) % HERO_WORDS.length);
          gsap.fromTo(
            word,
            { yPercent: 110, autoAlpha: 0 },
            { yPercent: 0, autoAlpha: 1, duration: 0.35, ease: "power2.out" },
          );
        },
      });
    }, 1800);

    return () => {
      window.clearInterval(interval);
      gsap.killTweensOf(word);
    };
  }, []);

  useEffect(() => {
    if (!isHoverDevice || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const lerp = { ...mouse };
    const handleMouseMove = (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);

    let animationFrame;
    const updateParallax = () => {
      lerp.x += (mouse.x - lerp.x) * 0.1;
      lerp.y += (mouse.y - lerp.y) * 0.1;

      const normalizedX = (lerp.x / window.innerWidth) * 2 - 1;
      const normalizedY = (lerp.y / window.innerHeight) * 2 - 1;

      if (contentRef.current) {
        contentRef.current.style.transform = `translate3d(${(normalizedX * -6).toFixed(2)}px, ${(normalizedY * -4).toFixed(2)}px, 0)`;
      }
      if (footerRef.current) {
        footerRef.current.style.transform = `translate3d(${(normalizedX * 4).toFixed(2)}px, ${(normalizedY * 3).toFixed(2)}px, 0)`;
      }

      animationFrame = window.requestAnimationFrame(updateParallax);
    };
    animationFrame = window.requestAnimationFrame(updateParallax);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isHoverDevice]);

  useEffect(() => {
    if (!isHoverDevice) return;

    const cta = ctaRef.current;
    if (!cta) return;

    const pulse = gsap.to(cta, {
      scale: 1.03,
      duration: 1.4,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: 4,
      paused: true,
    });

    const timeout = window.setTimeout(() => pulse.play(), 4000);
    const handleMouseMove = (event) => {
      if (!cta.matches(":hover")) return;

      const rect = cta.getBoundingClientRect();
      const dx = Math.max(-14, Math.min(14, (event.clientX - (rect.left + rect.width / 2)) * 0.25));
      const dy = Math.max(-10, Math.min(10, (event.clientY - (rect.top + rect.height / 2)) * 0.25));

      gsap.to(cta, {
        x: dx,
        y: dy,
        duration: 0.4,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("mousemove", handleMouseMove);
      pulse.kill();
    };
  }, [isHoverDevice]);

  const handleCtaMouseEnter = () => {
    if (!isHoverDevice) return;

    gsap.to(ctaRef.current, {
      scale: 1.08,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const handleCtaMouseLeave = () => {
    if (!isHoverDevice) return;

    gsap.to(ctaRef.current, {
      scale: 1,
      x: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.5)",
    });
  };

  const handleHeroPointerMove = (event) => {
    if (!isHoverDevice || event.pointerType === "touch" || !heroRef.current) return;

    const bounds = heroRef.current.getBoundingClientRect();
    const pointerX = event.clientX - bounds.left;
    const personStart = bounds.width < 640 ? 0.35 : 0.52;
    if (pointerX < bounds.width * personStart) {
      heroRef.current.classList.remove("has-spotlight");
      return;
    }

    heroRef.current.style.setProperty(
      "--spotlight-x",
      `${pointerX}px`,
    );
    heroRef.current.style.setProperty(
      "--spotlight-y",
      `${event.clientY - bounds.top}px`,
    );
    heroRef.current.classList.add("has-spotlight");
  };

  return (
    <section
      ref={heroRef}
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={() => heroRef.current?.classList.remove("has-spotlight")}
      className="subhero relative isolate h-[100svh] min-h-[36rem] w-full overflow-hidden bg-[#080808] font-mono text-white select-none sm:min-h-[42rem]"
    >
      <img
        src={heroImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 z-0 h-full w-full object-cover object-[72%_center] lg:object-[62%_center]"
      />
      <img
        src={heroImage}
        alt=""
        aria-hidden="true"
        className="subhero-spotlight-image absolute inset-0 z-[1] h-full w-full object-cover object-[72%_center] lg:object-[62%_center]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-gradient-to-r from-black via-black/75 to-black/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-gradient-to-t from-black/55 via-transparent to-black/20"
      />

      <div aria-hidden="true" className="subhero-smoke z-[3]">
        <svg className="absolute h-0 w-0" aria-hidden="true">
          <filter
            id="subhero-smoke-distortion"
            x="-30%"
            y="-30%"
            width="160%"
            height="160%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.028"
              numOctaves="3"
              seed="8"
              result="smokeNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="smokeNoise"
              scale="70"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
        <span className="subhero-smoke__cloud subhero-smoke__cloud--one" />
        <span className="subhero-smoke__cloud subhero-smoke__cloud--two" />
        <span className="subhero-smoke__cloud subhero-smoke__cloud--three" />
        <span className="subhero-smoke__cloud subhero-smoke__cloud--four" />
      </div>

      <Navigation navRef={navRef} />

      <main className="relative z-10 flex h-full flex-col justify-between px-3 pb-5 pt-24 sm:px-6 sm:pb-8 sm:pt-28 md:px-12 lg:px-16">
        <div className="flex flex-1 items-center">
          <div ref={contentRef} className="max-w-3xl will-change-transform">
            <p className="mb-5 text-[10px] uppercase tracking-[0.32em] text-white/70 sm:text-xs">
              Welcome to my portfolio
            </p>
            <h1 className="font-display text-[clamp(2.75rem,10vw,9rem)] leading-[0.88] tracking-[-0.06em]">
              <span className="block">Richmond</span>
              <span className="block">Gillaco</span>
            </h1>
            <p className="mt-5 max-w-md text-[11px] leading-5 tracking-[0.08em] text-white/75 sm:mt-7 sm:text-sm sm:leading-7 sm:tracking-[0.12em]">
              Full-stack web developer creating practical digital solutions and
              engaging web experiences.
            </p>
            <Link
              ref={ctaRef}
              to="/me"
              onMouseEnter={handleCtaMouseEnter}
              onMouseLeave={handleCtaMouseLeave}
              style={{ willChange: "transform" }}
              className="group relative mt-6 inline-flex items-center gap-4 overflow-hidden rounded-full border border-white/70 px-6 py-3 text-[10px] uppercase tracking-[0.25em] transition-colors duration-300 hover:bg-white hover:text-black sm:mt-10 sm:px-8 sm:py-4 sm:text-[11px]"
              aria-label="Meet Richmond Gillaco"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full transition-transform duration-700 ease-in-out group-hover:translate-x-full"
                style={{
                  background:
                    "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.3) 50%, transparent 60%)",
                }}
              />
              <span className="relative z-10 shrink-0">Meet</span>
              <span
                className="relative z-10 inline-block min-w-[6rem] overflow-hidden text-left"
                aria-hidden="true"
              >
                <span ref={wordRef} className="block">
                  {HERO_WORDS[wordIndex]}
                </span>
              </span>
              <svg
                width="11"
                height="11"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
                className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              >
                <path
                  d="M1 11L11 1M11 1H3M11 1V9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </Link>
          </div>
        </div>

        <footer
          ref={footerRef}
          className="flex flex-col gap-4 border-t border-white/20 pt-4 text-[9px] uppercase tracking-[0.2em] text-white/75 will-change-transform sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:pt-5 sm:text-[10px]"
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-x-6">
            <a
              href="https://www.linkedin.com/in/richmond-gillaco"
              target="_blank"
              rel="noreferrer"
              className="transition-opacity hover:opacity-50"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/RichmondCg"
              target="_blank"
              rel="noreferrer"
              className="transition-opacity hover:opacity-50"
            >
              GitHub
            </a>
            <a
              href="https://www.instagram.com/richmond_gillaco?igsh=cDJheHhxemx6ODhw"
              target="_blank"
              rel="noreferrer"
              className="transition-opacity hover:opacity-50"
            >
              Instagram
            </a>
            <a
              href="mailto:richmondcamusgillaco@gmail.com"
              className="rounded-full border border-white/40 px-4 py-2 transition-colors duration-300 hover:bg-white hover:text-black"
            >
              Send email
            </a>
          </div>
          <a
            href="#works"
            className="group inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            Scroll to explore
            <svg
              width="8"
              height="8"
              viewBox="0 0 8 8"
              fill="none"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-y-1"
            >
              <path
                d="M1 2.5L4 5.5L7 2.5"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
          </a>
        </footer>
      </main>
    </section>
  );
}

export default SubHero;
