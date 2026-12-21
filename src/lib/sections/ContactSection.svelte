<script lang="ts">
  import { onMount } from 'svelte';
  import { mountContactReveal } from '../animation/contact-reveal';
  import Container from '../components/Container.svelte';
  import TextLink from '../components/TextLink.svelte';
  import { contactChannels, contactDestinations } from '../data/contact';
  import { content, defaultLocale, type Locale } from '../data/content';
  import { navigation } from '../data/navigation';

  let { locale = defaultLocale }: { locale?: Locale } = $props();
  const copy = $derived(content[locale].contact);
  const channels = contactChannels.flatMap((id) => {
    const href = contactDestinations[id];
    return href ? [{ id, href }] : [];
  });
  let section: HTMLElement;

  onMount(() => mountContactReveal(section));

  function moveGlow(event: PointerEvent) {
    if (
      event.pointerType !== 'mouse' ||
      !window.matchMedia(
        '(hover: hover) and (prefers-reduced-motion: no-preference)',
      ).matches
    )
      return;

    const bounds = section.getBoundingClientRect();
    section.style.setProperty('--glow-x', `${event.clientX - bounds.left}px`);
    section.style.setProperty('--glow-y', `${event.clientY - bounds.top}px`);
    section.style.setProperty('--glow-opacity', '1');
  }
</script>

<section
  id={navigation[5].id}
  lang={locale}
  class="contact"
  aria-labelledby="contact-title"
  bind:this={section}
  onpointermove={moveGlow}
  onpointerleave={() => section.style.removeProperty('--glow-opacity')}
>
  <Container class="contact-layout">
    <div class="editorial">
      <h2 id="contact-title" class="type-monumental" data-contact-reveal>
        <span>{copy.title[0]}</span><span>{copy.title[1]}</span>
      </h2>
      <p class="type-lead muted" data-contact-reveal>{copy.description}</p>
      <div class="invitation" data-contact-reveal>
        {#if contactDestinations.email}
          <TextLink href={contactDestinations.email}>
            {copy.invitation}
          </TextLink>
        {:else}
          <p>{copy.invitation}</p>
        {/if}
      </div>
      {#if channels.length}
        <ul class="channels" role="list">
          {#each channels as { id, href } (id)}
            <li data-contact-reveal>
              <TextLink {href} download={id === 'cv' ? true : undefined}>
                {copy.channels[id]}
              </TextLink>
            </li>
          {/each}
        </ul>
      {/if}
    </div>
    <footer class="signature">
      <div>
        <p class="name">Nicolás Butterfield</p>
        <p>Río Gallegos, Patagonia Argentina</p>
      </div>
      <small>© 2027</small>
      <a href={`#${navigation[0].id}`}>
        {copy.home} <span aria-hidden="true">↑</span>
      </a>
    </footer>
  </Container>
</section>

<style>
  .contact {
    position: relative;
    isolation: isolate;
    background:
      radial-gradient(ellipse at 45% 48%, #005bff0d, transparent 67%),
      var(--color-background);
  }

  .contact::before {
    content: '';
    position: absolute;
    z-index: -1;
    inset: 0;
    pointer-events: none;
    opacity: 0;
    background: radial-gradient(
      circle at var(--glow-x, 50%) var(--glow-y, 50%),
      #005bff1c,
      transparent 23rem
    );
    transition: opacity 360ms ease;
  }

  @media (hover: hover) and (prefers-reduced-motion: no-preference) {
    .contact::before {
      opacity: var(--glow-opacity, 0);
    }
  }

  .contact :global(.contact-layout) {
    min-height: calc(100svh - 7rem);
    display: grid;
    grid-template-rows: 1fr auto;
  }

  .editorial {
    align-self: center;
    padding-block: clamp(3rem, 10vh, 8rem);
  }

  h2 {
    font-size: clamp(1.8rem, 8.5vw, 8.25rem);
    line-height: 0.93;
    overflow-wrap: anywhere;
  }

  h2 span {
    display: block;
  }

  .editorial > p {
    margin-top: clamp(1rem, 3vw, 2rem);
  }

  .invitation {
    margin-top: clamp(1.5rem, 4vw, 3rem);
    color: var(--color-accent);
    font-weight: 600;
    font-size: clamp(1rem, 2.4vw, 1.35rem);
  }

  .channels,
  .signature {
    display: flex;
    flex-wrap: wrap;
    gap: 0.65rem 1.5rem;
  }

  .channels {
    margin-top: 1.25rem;
  }

  .signature {
    align-items: end;
    justify-content: space-between;
    border-top: var(--border-thin);
    padding-block: 1.35rem;
    font-size: var(--size-secondary);
    color: var(--color-text-secondary);
  }

  .signature .name {
    color: var(--color-text);
    font-weight: 600;
  }

  .signature a {
    color: var(--color-accent);
    text-underline-offset: 0.3em;
    transition: color var(--duration-fast);
  }

  .signature a:hover,
  .signature a:focus-visible {
    color: var(--color-text);
    text-decoration: underline;
  }

  @media (max-width: 460px) {
    .signature > div {
      flex-basis: 100%;
    }
  }
</style>
