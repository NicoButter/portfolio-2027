<script lang="ts">
  import { onMount } from 'svelte';
  import { mountSkillsReveal } from '../animation/skills-reveal';
  import Container from '../components/Container.svelte';
  import DigitalMindEnvironment from '../components/DigitalMindEnvironment.svelte';
  import SkillsPortrait from '../components/SkillsPortrait.svelte';
  import { content, defaultLocale } from '../data/content';
  import { navigation } from '../data/navigation';
  import { skillReveals } from '../data/skills-portrait';

  import { skillTechnologies } from '../data/skill-technologies';

  const technologyPath = `${import.meta.env.BASE_URL}assets/technologies/`;
  const copy = content[defaultLocale].skills;
  const section = navigation[2];
  const exception = copy.humanException;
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
        <DigitalMindEnvironment />
        <div class="portrait-frame">
          <SkillsPortrait alt={copy.portrait} />
          <img
            class="human-portrait"
            data-human-portrait
            src={`${import.meta.env.BASE_URL}assets/portraits/leticia-cyberpunk.webp`}
            alt={exception.portrait}
            width="941"
            height="1672"
            loading="lazy"
            decoding="async"
          />
        </div>
        <ul class="callouts" role="list">
          {#each skillReveals as { area, fragment, side, level } (area)}
            <li
              class={['callout', side]}
              data-skill-for={fragment}
              style:--level={level}
            >
              <div class="callout-content">
                <span>{copy.areas[area]}</span>
                {#if skillTechnologies[area].length}
                  <ul class="technologies" role="list">
                    {#each skillTechnologies[area] as technology (technology.icon)}
                      <li data-technology>
                        <img
                          src={technologyPath + technology.icon}
                          alt=""
                          width="18"
                          height="18"
                          loading="lazy"
                        />
                        <span>{technology.name}</span>
                      </li>
                    {/each}
                  </ul>
                {/if}
              </div>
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
      <div class="human-exception" data-human-exception>
        <h3 class="technical-label">{exception.title}</h3>
        <p class="type-h3">{exception.name}</p>
        <dl aria-label={exception.note}>
          <div>
            <dt>{exception.mastery}:</dt>
            <dd>0%</dd>
          </div>
          <div>
            <dt>{exception.love}:</dt>
            <dd>∞</dd>
          </div>
        </dl>
        <p class="type-body">{exception.description}</p>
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
    overflow: clip;
  }

  .portrait-frame,
  .callouts {
    position: relative;
  }

  .portrait-frame {
    width: var(--portrait-width);
    isolation: isolate;
  }

  .human-portrait {
    display: block;
    width: 100%;
    height: auto;
    object-fit: contain;
    margin-block-start: 1rem;
    mask-image: linear-gradient(180deg, #000 89%, transparent);
  }

  .stage:global([data-layout]) .human-portrait {
    position: absolute;
    z-index: -1;
    inset: 0;
    height: 100%;
    margin: 0;
    opacity: 0;
  }

  .human-exception {
    display: grid;
    justify-items: center;
    gap: 0.3rem;
    text-align: center;
  }

  .human-exception h3 {
    color: var(--color-accent);
  }

  .human-exception dl {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 0.25rem 1rem;
    font: 0.8rem/1.4 var(--font-technical);
  }

  .human-exception dl div {
    display: flex;
    gap: 0.4rem;
  }

  .stage:global([data-layout]) .human-exception {
    opacity: 0;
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

  .callout-content {
    min-width: 0;
  }

  .technologies {
    display: flex;
    flex-wrap: wrap;
    column-gap: 0.65rem;
    row-gap: 0.35rem;
    margin-top: 0.4rem;
  }

  .technologies li {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    font: 500 0.78rem/1.2 var(--font-body);
    color: var(--color-text-secondary);
    white-space: nowrap;
  }

  .stage:global([data-layout]) [data-technology] {
    opacity: 0;
  }

  .technologies img {
    flex: none;
    width: 1.125rem;
    height: 1.125rem;
    object-fit: contain;
    background: #dbeaf9;
    padding: 1px;
    border-radius: 3px;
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
    grid-template-rows: auto minmax(0, 1fr) auto;
    row-gap: clamp(0.25rem, 1vh, 0.75rem);
    padding-block: 0.45rem 1rem;
  }

  .stage:global([data-layout='horizontal']) .scene {
    --portrait-width: min(37%, 28rem, calc((100svh - 17.5rem) * 0.59));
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
    grid-template-columns: minmax(0, 1fr) clamp(1.5rem, 4.5vw, 5rem);
    text-align: end;
  }

  .stage:global([data-layout='horizontal']) .right {
    inset-inline: calc(50% + 0.5 * var(--portrait-width)) 0;
    grid-template-columns: clamp(1.5rem, 4.5vw, 5rem) minmax(0, 1fr);
  }

  .stage:global([data-layout='horizontal']) .left .technologies {
    justify-content: flex-end;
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
