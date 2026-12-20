import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function mountDevelopmentsReveal(
  stage: HTMLElement,
  logo: HTMLImageElement,
  heading: HTMLElement,
  gallery: HTMLElement,
) {
  const slot = logo.parentElement;
  const section = stage.closest('section');
  if (!slot || !section) return;

  const media = gsap.matchMedia();
  try {
    gsap.registerPlugin(ScrollTrigger);
    media.add(
      {
        desktop: '(min-width: 900px)',
        tall: '(min-height: 820px)',
        motion: '(prefers-reduced-motion: no-preference)',
      },
      ({ conditions }) => {
        if (!conditions?.motion) return;

        const desktop = conditions.desktop;
        const clearance = () =>
          parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
        const pin =
          desktop &&
          conditions.tall &&
          stage.clientHeight <= innerHeight - clearance();
        const intro = () => {
          const frame = stage.getBoundingClientRect();
          const anchor = slot.getBoundingClientRect();
          const space = Math.min(stage.clientHeight, innerHeight - clearance());
          const width = Math.min(
            desktop ? frame.width * 0.76 : frame.width + 12,
            desktop ? 850 : 500,
            space * 1.65,
          );

          return {
            x: frame.left + frame.width / 2 - (anchor.left + anchor.width / 2),
            y:
              frame.top +
              space * (desktop ? 0.46 : 0.26) -
              (anchor.top + anchor.height / 2),
            scale: width / anchor.width,
          };
        };

        // Keep the slot in normal flow so transforms never affect its measured endpoint.
        const timeline = gsap.timeline({
          scrollTrigger: {
            id: 'developments-reveal',
            trigger: stage,
            start: () => `top ${clearance()}px`,
            end: () =>
              `+=${Math.round(Math.min(innerHeight * (pin ? 0.62 : 0.34), pin ? 550 : 270))}`,
            pin: Boolean(pin),
            pinType: 'transform',
            scrub: true,
            invalidateOnRefresh: true,
            refreshPriority: -1,
          },
        });

        timeline
          .to({}, { duration: 1 }, 0)
          .fromTo(
            logo,
            {
              x: () => intro().x,
              y: () => intro().y,
              scale: () => intro().scale,
            },
            { x: 0, y: 0, scale: 1, duration: 0.59, ease: 'power2.inOut' },
            0.12,
          )
          .fromTo(
            heading,
            { '--development-heading-opacity': 0 },
            {
              '--development-heading-opacity': 1,
              duration: 0.39,
              ease: 'power1.out',
            },
            0.32,
          )
          .fromTo(
            gallery,
            { '--development-gallery-opacity': 0 },
            {
              '--development-gallery-opacity': 1,
              duration: 0.34,
              ease: 'power1.out',
            },
            0.57,
          );
      },
    );
  } catch {
    media.revert();
    return;
  }

  let frame = 0;
  let width = stage.offsetWidth;
  let height = stage.offsetHeight;
  const observer = new ResizeObserver(() => {
    if (width === stage.offsetWidth && height === stage.offsetHeight) return;
    width = stage.offsetWidth;
    height = stage.offsetHeight;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      if (ScrollTrigger.getById('developments-reveal')) ScrollTrigger.refresh();
    });
  });
  observer.observe(stage);
  observer.observe(slot);

  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    media.revert();
  };
}
