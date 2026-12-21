import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function mountContactReveal(section: HTMLElement) {
  const media = gsap.matchMedia(section);
  media.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('[data-contact-reveal]', {
      opacity: 0.55,
      y: 12,
      stagger: 0.085,
      duration: 0.55,
      ease: 'power2.out',
      scrollTrigger: { trigger: section, start: 'top 82%', once: true },
    });
  });
  return () => media.revert();
}
