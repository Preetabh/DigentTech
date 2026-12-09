import { useEffect, type RefObject } from "react";
import { gsap, ScrollTrigger, isLowPowerDevice } from "./utils/gsapConfig";

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Transitions the active project details when CardSwap cycles or swaps cards.
 */
export function animateWorkSpotlight(container: HTMLElement | null) {
  if (!container || prefersReducedMotion()) return;

  const items = gsap.utils.toArray<HTMLElement>(".lb-work-spotlight-stagger", container);
  if (items.length) {
    gsap.killTweensOf(items);
    gsap.fromTo(
      items,
      { x: 16, opacity: 0.2 },
      {
        x: 0,
        opacity: 1,
        duration: 0.44,
        stagger: 0.038,
        ease: "power2.out",
        clearProps: "transform,opacity",
      }
    );
  }
}

export function useHomeGsapChoreography(rootRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window === "undefined" || prefersReducedMotion()) return;

    const cleanups: Array<() => void> = [];
    const lowPower = isLowPowerDevice();

    const ctx = gsap.context(() => {
      // 1. Rotating Canva DT Seal Emblem (paused when offscreen)
      const sealSvg = root.querySelector<HTMLElement>(".canva-seal-svg");
      const sealDisc = root.querySelector<HTMLElement>(".canva-seal-disc");
      if (sealSvg) {
        const spinTween = gsap.to(sealSvg, {
          rotation: 360,
          duration: 24,
          repeat: -1,
          ease: "none",
          force3D: true,
        });

        ScrollTrigger.create({
          trigger: sealSvg,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? spinTween.play() : spinTween.pause()),
          onRefresh: (self) => (self.isActive ? spinTween.play() : spinTween.pause()),
        });

        if (sealDisc) {
          const onEnter = () => {
            gsap.to(spinTween, { timeScale: 3.2, duration: 0.4, ease: "power2.out" });
            gsap.to(".canva-seal-core", { scale: 1.08, duration: 0.3, ease: "power2.out", force3D: true });
          };
          const onLeave = () => {
            gsap.to(spinTween, { timeScale: 1, duration: 0.6, ease: "power2.out" });
            gsap.to(".canva-seal-core", { scale: 1, duration: 0.4, ease: "power2.out", force3D: true });
          };
          sealDisc.addEventListener("mouseenter", onEnter);
          sealDisc.addEventListener("mouseleave", onLeave);
          cleanups.push(() => {
            sealDisc.removeEventListener("mouseenter", onEnter);
            sealDisc.removeEventListener("mouseleave", onLeave);
          });
        }
      }

      // 2. Hero Entrance + Interactive 3D Floating Models Choreography
      const heroLeftItems = gsap.utils.toArray<HTMLElement>(".canva-hero-left > *", root);
      const heroScene = root.querySelector<HTMLElement>(".canva-3d-hero-scene");
      const heroRig = root.querySelector<HTMLElement>(".canva-3d-hero-rig");
      const cubeRig = root.querySelector<HTMLElement>(".canva-3d-cube-rig");
      const floatTiles = gsap.utils.toArray<HTMLElement>(".canva-float-tile", root);

      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      if (heroLeftItems.length) {
        heroTl.fromTo(
          heroLeftItems,
          { y: 20, opacity: 0.08 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, clearProps: "transform,opacity" },
          0
        );
      }
      if (sealDisc) {
        heroTl.fromTo(
          sealDisc,
          { scale: 0.82, opacity: 0.15 },
          { scale: 1, opacity: 1, duration: 0.72, ease: "back.out(1.4)", clearProps: "transform,opacity" },
          0.12
        );
      }
      if (heroScene) {
        heroTl.fromTo(
          heroScene,
          { y: 24, opacity: 0.1 },
          { y: 0, opacity: 1, duration: 0.75, clearProps: "transform,opacity" },
          0.1
        );
      }
      if (floatTiles.length && !lowPower) {
        heroTl.fromTo(
          floatTiles,
          { y: 16, scale: 0.92, opacity: 0.12 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.62,
            stagger: 0.08,
            ease: "back.out(1.3)",
            clearProps: "transform,opacity",
          },
          0.18
        );

        // Subtle continuous floating offset on desktop for the 4 frosted service cards
        const mmTiles = gsap.matchMedia();
        mmTiles.add("(min-width: 601px)", () => {
          floatTiles.forEach((tile, idx) => {
            const tileTween = gsap.to(tile, {
              y: idx % 2 === 0 ? -7 : 7,
              duration: 2.8 + idx * 0.35,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
              force3D: true,
            });
            ScrollTrigger.create({
              trigger: tile,
              start: "top bottom",
              end: "bottom top",
              onToggle: (self) => (self.isActive ? tileTween.play() : tileTween.pause()),
              onRefresh: (self) => (self.isActive ? tileTween.play() : tileTween.pause()),
            });
          });
        });
        cleanups.push(() => mmTiles.revert());
      }

      // Smooth continuous levitation & interactive pointer 3D tilt for Hero & Pricing 3D Models
      const bindFloatingModel = (rigEl: HTMLElement | null, containerEl: HTMLElement | null, yAmp = 9) => {
        if (!rigEl || lowPower) return;
        const floatTween = gsap.to(rigEl, {
          y: -yAmp,
          rotation: 0.9,
          duration: 3.3,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          force3D: true,
        });

        ScrollTrigger.create({
          trigger: rigEl,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? floatTween.play() : floatTween.pause()),
          onRefresh: (self) => (self.isActive ? floatTween.play() : floatTween.pause()),
        });

        const finePtr = window.matchMedia?.("(pointer: fine)").matches;
        if (containerEl && finePtr) {
          gsap.set(containerEl, { transformPerspective: 1100 });
          const rxTo = gsap.quickTo(rigEl, "rotationX", { duration: 0.45, ease: "power2.out" });
          const ryTo = gsap.quickTo(rigEl, "rotationY", { duration: 0.45, ease: "power2.out" });

          const onMove = (e: MouseEvent) => {
            const rect = containerEl.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            rxTo(-ny * 10);
            ryTo(nx * 12);
          };
          const onLeave = () => {
            rxTo(0);
            ryTo(0);
          };
          containerEl.addEventListener("mousemove", onMove);
          containerEl.addEventListener("mouseleave", onLeave);
          cleanups.push(() => {
            containerEl.removeEventListener("mousemove", onMove);
            containerEl.removeEventListener("mouseleave", onLeave);
          });
        }
      };

      bindFloatingModel(heroRig, heroScene, 10);
      bindFloatingModel(cubeRig, root.querySelector<HTMLElement>(".canva-3d-cube-scene"), 8);

      // 5. Sticky header scroll class elevation
      const headerEl = document.querySelector<HTMLElement>(".site-header");
      if (headerEl) {
        const onHeaderScroll = () => {
          if (window.scrollY > 50) {
            headerEl.classList.add("is-fixed");
          } else {
            headerEl.classList.remove("is-fixed");
          }
        };
        onHeaderScroll();
        window.addEventListener("scroll", onHeaderScroll, { passive: true });
        cleanups.push(() => {
          window.removeEventListener("scroll", onHeaderScroll);
          headerEl.classList.remove("is-fixed");
        });
      }

      // 6. About & FAQ frame image parallax + GSAP Viewport-Paused Marquees (smooth on all PCs, never pauses on hover)
      const bindMarquee = (selector: string, viewportSelector: string, distancePct: number, dur: number) => {
        const track = root.querySelector<HTMLElement>(selector);
        const vp = root.querySelector<HTMLElement>(viewportSelector);
        if (!track || !vp) return;

        const tween = gsap.fromTo(
          track,
          { xPercent: 0 },
          {
            xPercent: distancePct,
            duration: dur,
            ease: "none",
            repeat: -1,
            force3D: true,
            overwrite: false,
          }
        );

        const rect = vp.getBoundingClientRect();
        const initiallyVisible = rect.bottom >= 0 && rect.top <= window.innerHeight;
        if (initiallyVisible) {
          tween.play();
        } else {
          tween.pause();
        }

        ScrollTrigger.create({
          trigger: vp,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? tween.play() : tween.pause()),
          onRefresh: (self) => (self.isActive ? tween.play() : tween.pause()),
        });
      };
      bindMarquee(".canva-ticker-track", ".canva-ticker", -33.333333, 36);
      bindMarquee(".lb-marquee-track", ".lb-marquee-viewport", -50, 38);

      const ownerImg = root.querySelector<HTMLElement>(".canva-owner-frame img");
      if (ownerImg && !lowPower) {
        gsap.fromTo(
          ownerImg,
          { yPercent: -4, scale: 1.06 },
          {
            yPercent: 4,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".canva-owner-frame",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }

      const storyHorizon = root.querySelector<HTMLElement>(".canva-story-horizon");
      if (storyHorizon && !lowPower) {
        gsap.fromTo(
          storyHorizon,
          { scale: 0.96, opacity: 0.72 },
          {
            scale: 1.06,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".canva-story-band",
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1,
            },
          }
        );
      }

      // 8. Work spotlight clip reveal + subtle image scrub
      const spotlightEl = root.querySelector<HTMLElement>(".lb-work-spotlight");
      if (spotlightEl) {
        const spotMedia = spotlightEl.querySelector<HTMLElement>(".lb-work-spotlight-media");
        const spotImg = spotlightEl.querySelector<HTMLElement>(".lb-work-spotlight-media img");
        const spotItems = gsap.utils.toArray<HTMLElement>(".lb-work-spotlight-stagger", spotlightEl);
        const spotTl = gsap.timeline({
          scrollTrigger: {
            trigger: spotlightEl,
            start: "top 87%",
            once: true,
          },
        });
        if (spotMedia) {
          spotTl.fromTo(
            spotMedia,
            { y: 14, scale: 0.985, opacity: 0.45 },
            { y: 0, scale: 1, opacity: 1, duration: 0.55, ease: "power3.out", force3D: true, clearProps: "transform,opacity" },
            0
          );
        }
        if (spotItems.length) {
          spotTl.fromTo(
            spotItems,
            { x: 18, opacity: 0.3 },
            { x: 0, opacity: 1, duration: 0.46, stagger: 0.04, ease: "power3.out", force3D: true, clearProps: "transform,opacity" },
            0.08
          );
        }
        if (spotImg && !lowPower) {
          gsap.fromTo(
            spotImg,
            { yPercent: -4, scale: 1.07 },
            {
              yPercent: 4,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: spotlightEl,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.05,
              },
            }
          );
        }
      }

      // 8B. What We Do: Pure GPU ScaleY + Opacity Black Curtain (zero clip-path rasterization on low PCs) + Dual X/Y Scroll Parallax
      const whatWeDoBand = root.querySelector<HTMLElement>(".lb-whatwedo-band");
      if (whatWeDoBand) {
        const blackCurtain = whatWeDoBand.querySelector<HTMLElement>(".lb-whatwedo-black-curtain");
        const isLightTheme = () => document.documentElement.dataset.theme === "light";

        const activateBlack = (fromDirection: "up" | "down" = "down") => {
          whatWeDoBand.classList.add("is-black-active");
          if (blackCurtain && isLightTheme()) {
            gsap.set(blackCurtain, {
              transformOrigin: fromDirection === "down" ? "center top" : "center bottom",
            });
            gsap.to(blackCurtain, {
              scaleY: 1,
              opacity: 1,
              duration: 0.56,
              ease: "power3.out",
              force3D: true,
              overwrite: "auto",
            });
          }
        };

        const deactivateToWhite = (leavingDirection: "up" | "down") => {
          if (!isLightTheme()) return;
          whatWeDoBand.classList.remove("is-black-active");
          if (blackCurtain) {
            gsap.set(blackCurtain, {
              transformOrigin: leavingDirection === "down" ? "center top" : "center bottom",
            });
            gsap.to(blackCurtain, {
              scaleY: 0,
              opacity: 0,
              duration: 0.45,
              ease: "power2.inOut",
              force3D: true,
              overwrite: "auto",
            });
          }
        };

        const wwTrigger = ScrollTrigger.create({
          trigger: whatWeDoBand,
          start: "top 74%",
          end: "bottom 26%",
          onEnter: () => activateBlack("down"),
          onEnterBack: () => activateBlack("up"),
          onLeave: () => deactivateToWhite("down"),
          onLeaveBack: () => deactivateToWhite("up"),
          onRefresh: (self) => {
            if (!isLightTheme()) {
              whatWeDoBand.classList.add("is-black-active");
              if (blackCurtain) gsap.set(blackCurtain, { opacity: 1, scaleY: 1 });
              return;
            }
            if (self.isActive) {
              whatWeDoBand.classList.add("is-black-active");
              if (blackCurtain) gsap.set(blackCurtain, { opacity: 1, scaleY: 1 });
            } else {
              whatWeDoBand.classList.remove("is-black-active");
              if (blackCurtain) {
                gsap.set(blackCurtain, {
                  transformOrigin: self.progress >= 0.5 ? "center top" : "center bottom",
                  opacity: 0,
                  scaleY: 0,
                });
              }
            }
          },
        });

        const themeObs = new MutationObserver(() => {
          wwTrigger.refresh();
          wwTrigger.vars.onRefresh?.(wwTrigger);
        });
        themeObs.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["data-theme"],
        });
        cleanups.push(() => themeObs.disconnect());

        {
          const wwHead = whatWeDoBand.querySelector<HTMLElement>(".lb-centered-header");
          if (wwHead) {
            gsap.fromTo(
              wwHead,
              { y: -20 },
              {
                y: 16,
                ease: "none",
                force3D: true,
                immediateRender: false,
                scrollTrigger: {
                  trigger: whatWeDoBand,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              }
            );
          }

          const mm = gsap.matchMedia();
          const wwCards = gsap.utils.toArray<HTMLElement>(".lb-whatwedo-grid .lb-wire-card", whatWeDoBand);
          const wwWatermarks = gsap.utils.toArray<HTMLElement>(".lb-wire-watermark", whatWeDoBand);
          const wwImages = gsap.utils.toArray<HTMLElement>(".lb-wire-media img", whatWeDoBand);

          mm.add("(min-width: 768px)", () => {
            wwCards.forEach((card, i) => {
              const col = i % 3;
              const xFrom = col === 0 ? -22 : col === 2 ? 22 : 0;
              const xTo = col === 0 ? 8 : col === 2 ? -8 : 0;
              const yFrom = col === 1 ? 34 : 20;
              const yTo = col === 1 ? -22 : -12;

              gsap.fromTo(
                card,
                { x: xFrom, y: yFrom },
                {
                  x: xTo,
                  y: yTo,
                  ease: "none",
                  force3D: true,
                  immediateRender: false,
                  scrollTrigger: {
                    trigger: whatWeDoBand,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.85,
                  },
                }
              );
            });
          });

          mm.add("(max-width: 767px)", () => {
            wwCards.forEach((card) => {
              gsap.fromTo(
                card,
                { y: 16 },
                {
                  y: -10,
                  ease: "none",
                  force3D: true,
                  immediateRender: false,
                  scrollTrigger: {
                    trigger: card,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.75,
                  },
                }
              );
            });
          });

          wwWatermarks.forEach((wm, i) => {
            const dir = i % 2 === 0 ? -16 : 16;
            gsap.fromTo(
              wm,
              { x: dir },
              {
                x: -dir,
                ease: "none",
                force3D: true,
                immediateRender: false,
                scrollTrigger: {
                  trigger: wm.closest(".lb-wire-card") || whatWeDoBand,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.9,
                },
              }
            );
          });

          wwImages.forEach((img) => {
            gsap.fromTo(
              img,
              { yPercent: -4, scale: 1.05 },
              {
                yPercent: 4,
                scale: 1,
                ease: "none",
                force3D: true,
                immediateRender: false,
                scrollTrigger: {
                  trigger: img.closest(".lb-wire-media") || whatWeDoBand,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.9,
                },
              }
            );
          });

          cleanups.push(() => mm.revert());
        }
      }

      // 9. Batched scroll reveal choreography across Home sections
      const batchTargets = [
        ".canva-services-aside > *",
        ".canva-matrix-cell",
        ".canva-device-card",
        ".lb-cardswap-showcase",
        ".lb-cardswap-dock",
        ".canva-story-left > *",
        ".canva-story-video-card",
        ".canva-owner-card",
        ".canva-pillar-col",
        ".canva-bento-card",
        ".canva-pricing-3grid .canva-pricing-card",
        ".canva-free-tier-strip",
        ".lb-testimonials-grid .lb-testimonial-card",
        ".lb-faq-photo-frame, .lb-faq-list .lb-faq-item",
        ".canva-cta-grid > *",
      ];

      batchTargets.forEach((selector) => {
        const els = gsap.utils.toArray<HTMLElement>(selector, root);
        if (!els.length) return;
        ScrollTrigger.batch(els, {
          start: "top 91%",
          once: true,
          onEnter: (batch) => {
            gsap.fromTo(
              batch,
              { y: 24, scale: 0.985, opacity: 0.12 },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.68,
                stagger: 0.075,
                ease: "power3.out",
                clearProps: "transform,opacity",
              }
            );
          },
        });
      });

      // 10. Fine-pointer magnetic controls and pointer sheen
      const finePointer = window.matchMedia?.("(pointer: fine)").matches;
      if (finePointer && !lowPower) {
        const magnetEls = root.querySelectorAll<HTMLElement>(
          ".canva-btn-cobalt, .canva-watch-story-btn, .lb-btn-rect, .canva-pricing-est-btn, .lb-fab-inquiry"
        );
        magnetEls.forEach((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

          const onMove = (e: MouseEvent) => {
            const rect = el.getBoundingClientRect();
            const relX = (e.clientX - rect.left - rect.width / 2) * 0.2;
            const relY = (e.clientY - rect.top - rect.height / 2) * 0.2;
            xTo(Math.max(-7, Math.min(7, relX)));
            yTo(Math.max(-7, Math.min(7, relY)));
          };

          const onLeave = () => {
            gsap.to(el, { x: 0, y: 0, duration: 0.65, ease: "elastic.out(1, 0.45)" });
          };

          el.addEventListener("mousemove", onMove);
          el.addEventListener("mouseleave", onLeave);
          cleanups.push(() => {
            el.removeEventListener("mousemove", onMove);
            el.removeEventListener("mouseleave", onLeave);
          });
        });

        const glowTargets = root.querySelectorAll<HTMLElement>(
          ".canva-matrix-cell, .canva-bento-card, .canva-pricing-card, .canva-free-tier-strip, .lb-cardswap-showcase"
        );
        glowTargets.forEach((el) => {
          const onPointerMove = (e: PointerEvent) => {
            const rect = el.getBoundingClientRect();
            const mx = ((e.clientX - rect.left) / rect.width) * 100;
            const my = ((e.clientY - rect.top) / rect.height) * 100;
            el.style.setProperty("--mx", `${mx.toFixed(1)}%`);
            el.style.setProperty("--my", `${my.toFixed(1)}%`);
          };
          el.addEventListener("pointermove", onPointerMove, { passive: true });
          cleanups.push(() => {
            el.removeEventListener("pointermove", onPointerMove);
          });
        });
      }
    }, root);

    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [rootRef]);
}
