import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function mountLabAmbient(scene: HTMLElement, glow: HTMLElement) {
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.fromTo(
      glow,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1.15,
        ease: 'power2.out',
        scrollTrigger: { trigger: scene, start: 'top 87%', once: true },
      },
    );
  });
  return () => media.revert();
}
