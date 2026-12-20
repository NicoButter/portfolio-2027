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

      const timeline = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          id: 'skills-reveal',
          trigger: stage,
          start: () => `top ${navClearance()}px`,
          end: horizontal
            ? () => `+=${stage.clientHeight * (desktop ? 2 : 1.45)}`
            : () =>
                `+=${Math.max(stage.clientHeight * 0.5, stage.clientHeight + navClearance() - window.innerHeight / 2)}`,
          pin: horizontal,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      timeline.to({}, { duration: 1 }, 0);
      timeline
        .set('[data-portrait-master]', { opacity: 0 }, 0.1)
        .set('[data-portrait-fragments]', { opacity: 1 }, 0.1);

      portraitFragments.forEach(({ id, offset: [x, y], rotation }) => {
        timeline.to(
          `[data-fragment="${id}"]`,
          {
            xPercent: x * (desktop ? 1.18 : tablet ? 0.79 : 0.28),
            yPercent: y * (horizontal ? 1 : 0.5),
            rotation: rotation * (horizontal ? 0.8 : 0.35),
            duration: 0.26,
          },
          0.1,
        );
      });

      skillReveals.forEach(({ fragment, side, start }) => {
        const label = `[data-skill-for="${fragment}"]`;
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
      };
    },
  );

  return () => media.revert();
}
