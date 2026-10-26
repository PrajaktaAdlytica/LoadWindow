import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import "lenis/dist/lenis.css";
gsap.registerPlugin(ScrollTrigger, SplitText);
export function useMotion(paused) {
  const location = useLocation();
  const previous = useRef(null);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    let lenis;
    let frame;
    let refreshTimer;
    let disposed = false;
    const routeKey = location.pathname + location.hash;
    const routeChanged = previous.current !== routeKey;
    if (routeChanged) window.scrollTo(0, 0);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (paused) return;
      lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true,
        // Router/hash navigation is resolved after the new route mounts below.
        // Lenis's document click handler can run before the destination exists.
        anchors: false,
        autoRaf: false,
      });
      lenis.on("scroll", ScrollTrigger.update);
      frame = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(frame);
      gsap.ticker.lagSmoothing(0);
      gsap.utils.toArray(".cinematic-band").forEach((scene) => {
        const pic = scene.querySelector("img");
        gsap.fromTo(pic, { scale: 1.22, yPercent: -8 }, { scale: 1, yPercent: 8, ease: "none", scrollTrigger: {trigger:scene,start:"top bottom",end:"bottom top",scrub:0.8} });
        gsap.fromTo(scene.querySelectorAll(".scene-copy > *, .scene-tags > *"), {y:65,opacity:0}, {y:0,opacity:1,stagger:0.15,ease:"power2.out",scrollTrigger:{trigger:scene,start:"top 75%",end:"top 20%",scrub:0.7}});
      });
      gsap.utils.toArray(".pricing-card").forEach((card,i) => gsap.fromTo(card,{y:80,opacity:0},{y:0,opacity:1,duration:0.85,delay:(i%3)*0.12,ease:"power3.out",scrollTrigger:{trigger:card,start:"top 92%",toggleActions:"play none none reverse"}}));
      if(document.querySelector(".hero-content")) gsap.fromTo(".hero-content > *",{y:35,opacity:0},{y:0,opacity:1,duration:1,stagger:0.12,ease:"power3.out",scrollTrigger:{trigger:".home-hero",start:"top 60%",toggleActions:"play none none none"}});
      const splits = [];
      // Split only noninteractive editorial headings. Revert before route DOM unmount.
      gsap.utils.toArray("main h2, .page-hero h1").forEach((heading) => {
        if (
          heading.closest(".demo-app, .decision-figure") ||
          heading.querySelector("a, button")
        )
          return;
        const split = new SplitText(heading, {
          type: "words",
          aria: "auto",
          wordsClass: "text-reveal-word",
        });
        splits.push(split);
        gsap.fromTo(
          split.words,
          { y: 32, opacity: 0.15 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.045,
            ease: "power2.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 94%",
              end: "top 66%",
              scrub: 0.5,
            },
          },
        );
      });
      gsap.utils.toArray(".graphic-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 55, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 97%",
              end: "top 65%",
              scrub: 0.6,
            },
          },
        );
      });
      gsap.utils.toArray(".decision-figure").forEach((figure) => {
        if (figure.closest(".demo-app, .home-hero, .page-hero")) return;
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: figure,
            start: "top 92%",
            end: "center 55%",
            scrub: 0.65,
          },
        });
        const lines = figure.querySelectorAll(".plot-drawing > svg, .network-lines");
        const vertical = figure.querySelectorAll(".grow-y");
        const horizontal = figure.querySelectorAll(".grow-x");
        const nodes = figure.querySelectorAll(".network-node, .matrix-row");
        if (lines.length)
          timeline.fromTo(
            lines,
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", stagger: 0.2, duration: 1, ease: "none" },
            0,
          );
        if (vertical.length)
          timeline.fromTo(
            vertical,
            { scaleY: 0.06 },
            { scaleY: 1, stagger: 0.15, duration: 1, ease: "power2.out" },
            0,
          );
        if (horizontal.length)
          timeline.fromTo(
            horizontal,
            { scaleX: 0.06 },
            { scaleX: 1, stagger: 0.15, duration: 1, ease: "power2.out" },
            0,
          );
        if (nodes.length)
          timeline.fromTo(
            nodes,
            { y: 15, opacity: 0.25 },
            { y: 0, opacity: 1, stagger: 0.18, duration: 0.6 },
            0,
          );
      });
      gsap.utils
        .toArray(
          ".process-grid, .flow-diagram, .research-columns, .resource-grid",
        )
        .forEach((grid) => {
          gsap.fromTo(
            grid.children,
            { y: 40, opacity: 0.1 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.12,
              ease: "power2.out",
              scrollTrigger: {
                trigger: grid,
                start: "top 94%",
                end: "top 58%",
                scrub: 0.5,
              },
            },
          );
        });
      if (document.querySelector(".hero-decision-card"))
        gsap.fromTo(
          ".hero-decision-card",
          { y: 0, rotation: 0 },
          {
            y: -75,
            rotation: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ".home-hero",
              start: "top top",
              end: "bottom top",
              scrub: 0.7,
            },
          },
        );
      gsap.utils.toArray(".reveal").forEach((el) =>
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 93%",
              end: "top 72%",
              scrub: true,
            },
          },
        ),
      );
      if (document.querySelector(".hero-photo"))
        gsap.to(".hero-photo", {
          yPercent: 9,
          scale: 1.045,
          ease: "none",
          scrollTrigger: {
            trigger: ".home-hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      if (document.querySelector(".hero-event"))
        gsap.fromTo(
          ".hero-event",
          { "--line-progress": 0.4 },
          {
            "--line-progress": 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".home-hero",
              start: "top top",
              end: "bottom 35%",
              scrub: true,
            },
          },
        );
      if (document.querySelector(".evidence-layout")) {
        gsap.fromTo(
          ".evidence-layout .evidence-card",
          { y: 50, rotation: 0 },
          {
            y: 0,
            rotation: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ".evidence-layout",
              start: "top 90%",
              end: "top 35%",
              scrub: true,
            },
          },
        );
        gsap.fromTo(
          ".drawing-wrap",
          { y: 25 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ".evidence-layout",
              start: "top 90%",
              end: "top 35%",
              scrub: true,
            },
          },
        );
      }
      const review = document.querySelector(".review-scene");
      if (review)
        gsap.fromTo(
          ".review-event-line",
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: "top",
            ease: "none",
            scrollTrigger: {
              trigger: review,
              start: "top 65%",
              end: "top 5%",
              scrub: true,
            },
          },
        );
      return () => {
        if (frame) gsap.ticker.remove(frame);
        lenis?.destroy();
        lenis = null;
        splits.forEach((split) => split.revert());
      };
    });
    media.add(
      "(min-width: 1000px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)",
      () => {
        if (paused) return;
        const stack = document.querySelector(".stack-scene");
        if (stack) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stack,
              start: "top 88px",
              end: "+=950",
              pin: true,
              scrub: 0.7,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
          tl.fromTo(".stack-top", { y: 180 }, { y: 0, duration: 1 }, 0)
            .fromTo(".stack-middle", { y: 95 }, { y: 0, duration: 0.8 }, 0.25)
            .fromTo(
              ".layer-note",
              { x: 12 },
              { x: 0, stagger: 0.22, duration: 0.35 },
              0.15,
            );
        }
        const journey = document.querySelector(".journey-pin");
        const track = document.querySelector(".journey-track");
        if (journey && track) {
          gsap.to(track, {
            x: () => -(track.scrollWidth - journey.clientWidth),
            ease: "none",
            scrollTrigger: {
              trigger: journey,
              start: "top 88px",
              end: () => "+=" + (track.scrollWidth - journey.clientWidth),
              pin: true,
              scrub: 0.65,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                document
                  .querySelector(".journey-meter")
                  ?.style.setProperty("--progress", self.progress);
              },
            },
          });
        }
      },
    );
    const hash = decodeURIComponent(location.hash.slice(1));
    refreshTimer = setTimeout(() => {
      if (disposed) return;
      ScrollTrigger.refresh();
      // Pin spacers change document length; refresh Lenis before clamping anchors.
      lenis?.resize();
      previous.current = routeKey;
      if (hash && routeChanged) {
        const target = document.getElementById(hash);
        if (target)
          lenis
            ? lenis.scrollTo(target, { immediate: true })
            : target.scrollIntoView();
      }
    }, 220);
    let heroScroll;
    const cancelHeroScroll = () => heroScroll?.kill();
    const toHero = (event) => {
      const hero = document.getElementById('question'); if(!hero) return;
      const top = hero.getBoundingClientRect().top + window.scrollY;
      heroScroll?.kill();
      const immediate = event.detail?.instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if(immediate) {lenis ? lenis.scrollTo(top,{immediate:true}) : window.scrollTo(0,top); return;}
      const position = {y:window.scrollY};
      heroScroll = gsap.to(position,{y:top,duration:1.45,ease:'power2.inOut',onUpdate:()=>{
        if(lenis) lenis.scrollTo(position.y,{immediate:true});
        else window.scrollTo(0,position.y);
      }});
    };
    window.addEventListener('loadwindow:hero',toHero);
    window.addEventListener('wheel',cancelHeroScroll,{passive:true});
    window.addEventListener('touchstart',cancelHeroScroll,{passive:true});
    window.addEventListener('keydown',cancelHeroScroll);
    const onAssets = () => {
      if (!disposed) ScrollTrigger.refresh();
    };
    document.fonts.ready.then(onAssets);
    window.addEventListener("load", onAssets);
    return () => {
      disposed = true;
      clearTimeout(refreshTimer);
      window.removeEventListener("loadwindow:hero",toHero);
      cancelHeroScroll();
      window.removeEventListener("wheel",cancelHeroScroll);
      window.removeEventListener("touchstart",cancelHeroScroll);
      window.removeEventListener("keydown",cancelHeroScroll);
      window.removeEventListener("load", onAssets);
      media.revert();
    };
  }, [location.pathname, location.hash, paused]);
}
