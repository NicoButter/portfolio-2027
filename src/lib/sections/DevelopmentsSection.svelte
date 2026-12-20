<script lang="ts">
  import { onMount } from 'svelte';
  import { mountDevelopmentsReveal } from '../animation/developments-reveal';
  import Container from '../components/Container.svelte';
  import ProjectPanel from '../components/ProjectPanel.svelte';
  import ProjectSelector from '../components/ProjectSelector.svelte';
  import { content, defaultLocale, type Locale } from '../data/content';
  import { navigation } from '../data/navigation';
  import { projects, type Project } from '../data/projects';

  let { locale = defaultLocale }: { locale?: Locale } = $props();
  const copy = $derived(content[locale].developments);
  const section = navigation[3];
  let project = $state<Project>(projects[0]);
  let stage: HTMLDivElement;
  let logo: HTMLImageElement;
  let heading: HTMLDivElement;
  let gallery: HTMLDivElement;

  onMount(() => mountDevelopmentsReveal(stage, logo, heading, gallery));
</script>

<section
  id={section.id}
  lang={locale}
  class="section ecosystem"
  aria-labelledby="developments-title"
>
  <Container>
    <div class="stage" bind:this={stage}>
      <header class="editorial">
        <div class="editorial-copy" bind:this={heading}>
          <p class="technical-label accent-text">04 / {section.label}</p>
          <h2 id="developments-title" class="type-display" lang="en">
            From Ideas to Reality
          </h2>
          <p class="type-lead muted">{copy.description}</p>
        </div>
        <div class="brand-lockup">
          <img
            bind:this={logo}
            src={`${import.meta.env.BASE_URL}assets/brand/logos/vetrabyte.webp`}
            width="2172"
            height="724"
            alt="Vetrabyte — Software Development"
            loading="lazy"
            decoding="async"
          />
        </div>
      </header>
      <div class="gallery" bind:this={gallery}>
        <ProjectSelector
          {projects}
          active={project.id}
          label={copy.catalog}
          select={(selected) => (project = selected)}
        />
        <ProjectPanel {project} {locale} />
      </div>
    </div>
  </Container>
</section>

<style>
  .ecosystem {
    overflow-anchor: none;
    background:
      radial-gradient(ellipse at 86% 0%, #005bff1a, transparent 52%),
      var(--color-surface);
  }

  .stage {
    isolation: isolate;
  }

  .editorial-copy {
    opacity: var(--development-heading-opacity, 1);
  }

  .gallery {
    opacity: var(--development-gallery-opacity, 1);
  }

  .gallery:focus-within {
    opacity: 1;
  }

  .editorial {
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    align-items: start;
    gap: clamp(1rem, 5vw, 5rem);
  }

  .editorial h2 {
    max-width: 12ch;
    margin-block: 0.55rem;
  }

  .brand-lockup {
    position: relative;
    z-index: 1;
    pointer-events: none;
    width: min(100%, 28rem);
    justify-self: end;
    align-self: start;
  }

  .brand-lockup img {
    display: block;
    width: 100%;
    height: auto;
  }

  @media (max-width: 700px) {
    .editorial {
      grid-template-columns: minmax(0, 1fr);
    }
    .brand-lockup {
      justify-self: start;
      width: min(100%, 21rem);
    }
  }
</style>
