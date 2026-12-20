<script lang="ts">
  import { onMount } from 'svelte';
  import { mountSkillsReveal } from '../animation/skills-reveal';
  import Container from '../components/Container.svelte';
  import SkillsPortrait from '../components/SkillsPortrait.svelte';
  import { content, defaultLocale } from '../data/content';
  import { navigation } from '../data/navigation';
  import { skillReveals } from '../data/skills-portrait';

  const copy = content[defaultLocale].skills;
  const section = navigation[2];
  let stage: HTMLDivElement;

  onMount(() => mountSkillsReveal(stage));
</script>

<section id={section.id} class="skills" aria-labelledby="skills-title">
  <Container>
    <div class="stage" bind:this={stage}>
      <header class="heading">
        <p class="technical-label accent-text">03 / {section.label}</p>
        <h2 class="type-h2" id="skills-title">{section.subtitle}</h2>
        <p class="type-body muted">{copy.description}</p>
      </header>

      <div class="scene">
        <div class="portrait-frame">
          <SkillsPortrait alt={copy.portrait} />
        </div>
        <ul class="callouts" role="list">
          {#each skillReveals as { area, fragment, side, level } (area)}
            <li
              class={['callout', side]}
              data-skill-for={fragment}
              style:--level={level}
            >
              <span>{copy.areas[area]}</span>
              <svg
                class="connector"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d={side === 'left'
                    ? 'M0 9 L23 9 L35 1 H100'
                    : 'M100 9 H77 L65 1 H0'}
                  vector-effect="non-scaling-stroke"
                />
              </svg>
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </Container>
</section>

<style>
  .skills {
    background: radial-gradient(
      ellipse at 50% 42%,
      var(--color-surface) 0%,
      var(--color-background) 70%
    );
    padding-block-end: var(--space-section);
  }

  .stage {
    display: grid;
    align-content: start;
    row-gap: clamp(1.25rem, 3vh, 2.25rem);
  }

  .heading {
    display: grid;
    justify-items: center;
    gap: 0.55rem;
    text-align: center;
    line-height: 1.3;
  }

  .scene {
    --portrait-width: min(78%, 22rem);
    position: relative;
    display: grid;
    align-items: center;
    justify-items: center;
    min-width: 0;
  }

  .portrait-frame {
    width: var(--portrait-width);
  }

  .callouts {
    width: min(100%, 34rem);
    margin-block-start: 1.25rem;
    border-inline-start: 1px solid var(--color-border);
    padding-inline-start: 0;
  }

  .callout {
    display: grid;
    grid-template-columns: 1rem minmax(0, 1fr);
    align-items: center;
    gap: 0.55rem;
    padding-block: 0.6rem;
    color: var(--color-text);
    font: 600 clamp(1.025rem, 2vw, 1.25rem) / 1.2 var(--font-display);
    overflow-wrap: anywhere;
  }

  .callout span {
    display: block;
  }

  .connector {
    grid-area: 1 / 1;
    width: 100%;
    height: 0.6rem;
    color: var(--color-accent);
    fill: none;
    stroke: currentColor;
    stroke-width: 1;
    opacity: 0.65;
  }

  .stage:global([data-layout='horizontal']) {
    height: calc(100svh - 7rem);
    grid-template-rows: auto minmax(0, 1fr);
    padding-block: 0.45rem 1rem;
  }

  .stage:global([data-layout='horizontal']) .scene {
    --portrait-width: min(37%, 28rem, calc((100svh - 15.5rem) * 0.58));
  }

  .stage:global([data-layout='horizontal']) .callouts {
    position: absolute;
    inset: 0;
    width: auto;
    margin: 0;
    border: 0;
    padding: 0;
    pointer-events: none;
  }

  .stage:global([data-layout='horizontal']) .callout {
    position: absolute;
    display: grid;
    align-items: center;
    gap: 0.75rem;
    top: calc(50% + var(--level) * var(--portrait-width));
    translate: 0 -50%;
    padding: 0;
    font-size: clamp(1rem, 1.6vw, 1.55rem);
  }

  .stage:global([data-layout='horizontal']) .left {
    inset-inline: 0 calc(50% + 0.5 * var(--portrait-width));
    grid-template-columns: minmax(0, 1fr) clamp(1.5rem, 7vw, 7rem);
    text-align: end;
  }

  .stage:global([data-layout='horizontal']) .right {
    inset-inline: calc(50% + 0.5 * var(--portrait-width)) 0;
    grid-template-columns: clamp(1.5rem, 7vw, 7rem) minmax(0, 1fr);
  }

  .connector {
    transform-origin: left;
  }

  .stage:global([data-layout='horizontal']) .left .connector {
    grid-area: 1 / 2;
    transform-origin: right;
  }

  @media (min-width: 700px) {
    .scene {
      --portrait-width: min(46%, 23rem);
    }
  }
</style>
