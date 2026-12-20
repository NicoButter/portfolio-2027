import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portraitFragments, skillReveals } from '../data/skills-portrait';

export function mountSkillsReveal(stage: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger);

  const media = gsap.matchMedia(stage);
  media.add(
    {
      desktop: '(min-width: 900px) and (min-height: 650px)',
      tablet: '(min-width: 700px) and (min-height: 520px)',
      motion: '(prefers-reduced-motion: no-preference)',
    },
    ({ conditions }) => {
      if (!conditions?.motion) return;

      const { desktop, tablet } = conditions;
      const horizontal = desktop || tablet;
      stage.dataset.layout = horizontal ? 'horizontal' : 'vertical';

      const scrollMargin = stage.closest('section');
      const navClearance = () =>
        scrollMargin
          ? parseFloat(getComputedStyle(scrollMargin).scrollMarginTop)
          : 112;

      const portrait = stage.querySelector<HTMLElement>('.portrait-frame');
      const timeline = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          id: 'skills-reveal',
          trigger: stage,
          start: () => `top ${navClearance()}px`,
          end: horizontal
            ? () => `+=${stage.clientHeight * (desktop ? 2 : 1.45)}`
            : () => `+=${(portrait?.clientHeight ?? 320) * 0.6}`,
          pin: horizontal,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      timeline.to({}, { duration: 1 }, 0);
      timeline
        .set('[data-portrait-master]', { opacity: 0 }, 0.1)
        .set('[data-portrait-fragments]', { opacity: 1 }, 0.1)
        .fromTo(
          '[data-mind-light]',
          { opacity: 0.18, scale: 0.9 },
          { opacity: 1, scale: 1.08, duration: 0.52 },
          0.1,
        )
        .fromTo(
          '[data-mind-engineering]',
          { opacity: 0.04 },
          { opacity: 0.42, duration: 0.48 },
          0.13,
        )
        .fromTo(
          '[data-mind-core]',
          { opacity: 0, scale: 0.74, rotation: -14 },
          { opacity: 0.86, scale: 1, rotation: 0, duration: 0.32 },
          0.16,
        )
        .to(
          '[data-mind-core]',
          { opacity: 0, scale: 1.12, duration: 0.19 },
          0.51,
        )
        .fromTo(
          '[data-human-portrait]',
          { opacity: 0, scale: 0.97 },
          { opacity: 1, scale: 1, duration: 0.3 },
          0.55,
        )
        .fromTo(
          '[data-human-exception]',
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.1 },
          0.85,
        )
        .fromTo(
          '[data-mind-knowledge]',
          { opacity: 0, y: 9 },
          { opacity: 0.42, y: 0, duration: 0.43 },
          0.28,
        );

      portraitFragments.forEach(({ id, offset: [x, y], rotation }) => {
        timeline
          .to(
            `[data-fragment="${id}"]`,
            {
              xPercent: x * (desktop ? 1.18 : tablet ? 0.79 : 0.28),
              yPercent: y * (horizontal ? 1 : 0.5),
              rotation: rotation * (horizontal ? 0.8 : 0.35),
              z: desktop ? Math.abs(x) * 1.8 - y : horizontal ? Math.abs(x) : 0,
              rotationX: horizontal ? -y * 0.55 : 0,
              rotationY: horizontal ? x * 0.62 : 0,
              '--fragment-light': desktop ? 0.54 : 0.32,
              duration: 0.24 + Math.abs(x) * 0.003,
            },
            0.1,
          )
          .to(
            `[data-fragment="${id}"]`,
            {
              xPercent: x * (horizontal ? 11 : 7),
              yPercent: y * 10,
              rotation: rotation * 2,
              z: horizontal ? 25 + Math.abs(x) * 2 : 0,
              opacity: 0,
              duration: 0.2,
              ease: 'power2.in',
            },
            0.5,
          );
      });

      skillReveals.forEach(({ fragment, side, start }) => {
        const label = `[data-skill-for="${fragment}"]`;
        const technologies = stage.querySelectorAll(
          `${label} [data-technology]`,
        );
        if (technologies.length) {
          timeline.fromTo(
            technologies,
            {
              opacity: 0,
              scale: 0.89,
              x: horizontal ? (side === 'left' ? 9 : -9) : 0,
              y: horizontal ? 0 : 5,
            },
            {
              opacity: 1,
              scale: 1,
              x: 0,
              y: 0,
              duration: 0.07,
              stagger: { amount: 0.025 },
              ease: 'power2.out',
              immediateRender: false,
            },
            start + 0.01,
          );
        }
        timeline
          .fromTo(
            label,
            {
              opacity: 0,
              x: horizontal ? (side === 'left' ? 14 : -14) : 0,
              y: horizontal ? 0 : 8,
            },
            { opacity: 1, x: 0, y: 0, duration: 0.105, ease: 'power2.out' },
            start,
          )
          .fromTo(
            `${label} .connector`,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.105 },
            start,
          );
      });

      return () => {
        delete stage.dataset.layout;
        stage
          .querySelectorAll<HTMLElement>('[data-technology]')
          .forEach(({ style }) => {
            style.removeProperty('opacity');
            style.removeProperty('transform');
          });
      };
    },
  );

  return () => media.revert();
}
