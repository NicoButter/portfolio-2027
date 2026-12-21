<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { mountLabAmbient } from '../animation/lab-ambient';
  import {
    labContent,
    labZones,
    type LabTopic,
    type LabZone,
  } from '../data/lab';
  import type { Locale } from '../data/content';
  import LabPanel from './LabPanel.svelte';

  let { locale }: { locale: Locale } = $props();
  const copy = $derived(labContent[locale]);
  let scene: HTMLDivElement;
  let glow: HTMLDivElement;
  let panel: HTMLDivElement;
  let opener: HTMLButtonElement | null = null;
  let lit = $state(false);
  let selected = $state<LabTopic | null>(null);
  let hover = $state<LabZone | null>(null);
  let focus = $state<LabZone | null>(null);
  const highlighted = $derived(
    labZones.find(({ id }) => id === (hover ?? focus ?? selected)),
  );

  onMount(() => mountLabAmbient(scene, glow));

  function label(id: LabZone) {
    return id === 'light' ? copy.light : copy.topics[id].title;
  }

  async function activate(id: LabZone, button: HTMLButtonElement) {
    if (id === 'light') {
      lit = !lit;
      return;
    }
    opener = button;
    selected = id;
    await tick();
    panel?.focus({ preventScroll: true });
    if (panel && panel.getBoundingClientRect().bottom > window.innerHeight) {
      panel.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
  }

  function close() {
    selected = null;
    opener?.focus({ preventScroll: true });
  }
</script>

<svelte:window
  onkeydown={(event) => {
    if (event.key === 'Escape' && !event.defaultPrevented && selected) close();
  }}
/>

<div class="workspace">
  <div
    class={['scene', { lit, highlighted: highlighted !== undefined }]}
    style:--spot-x={highlighted ? `${highlighted.x}%` : '50%'}
    style:--spot-y={highlighted ? `${highlighted.y}%` : '50%'}
    style:--spot-width={highlighted ? `${highlighted.width * 0.58}%` : '10%'}
    style:--spot-height={highlighted ? `${highlighted.height * 0.65}%` : '10%'}
    bind:this={scene}
  >
    <img
      src={`${import.meta.env.BASE_URL}assets/lab/lab-setup.webp`}
      alt={copy.image}
      width="1672"
      height="941"
      loading="lazy"
      decoding="async"
    />
    <div class="shade" aria-hidden="true"></div>
    <div class="glow" bind:this={glow} aria-hidden="true"></div>
    {#each labZones as zone (zone.id)}
      {@render control(zone.id, zone)}
    {/each}
  </div>

  <div class="compact-controls">
    {#each labZones as zone (zone.id)}
      {@render control(zone.id)}
    {/each}
  </div>

  <div
    class="panel-position"
    id="lab-topic-panel"
    tabindex="-1"
    bind:this={panel}
    hidden={!selected}
  >
    {#if selected}
      <LabPanel {...copy.topics[selected]} closeLabel={copy.close} {close} />
    {/if}
  </div>
</div>

{#snippet control(id: LabZone, zone?: (typeof labZones)[number])}
  <button
    type="button"
    class={{ hotspot: !!zone, current: highlighted?.id === id }}
    style:left={zone && `${zone.x}%`}
    style:top={zone && `${zone.y}%`}
    style:--zone-width={zone && `${zone.width}%`}
    style:--zone-height={zone && `${zone.height}%`}
    aria-label={label(id)}
    aria-pressed={id === 'light' ? lit : undefined}
    aria-expanded={id === 'light' ? undefined : selected === id}
    aria-controls={id === 'light' ? undefined : 'lab-topic-panel'}
    onpointerenter={(event) => {
      if (event.pointerType === 'mouse') hover = id;
    }}
    onpointerleave={() => {
      hover = null;
    }}
    onfocus={(event) => {
      if (event.currentTarget.matches(':focus-visible')) {
        focus = id;
        hover = null;
      }
    }}
    onblur={() => {
      focus = null;
    }}
    onclick={(event) => {
      void activate(id, event.currentTarget);
    }}
  >
    {#if zone}<span class="marker" aria-hidden="true">+</span>{/if}
    <span class="label">{label(id)}</span>
  </button>
{/snippet}

<style>
  .workspace,
  .scene {
    position: relative;
  }

  .scene {
    --ambient: 0.28;
    aspect-ratio: 1672 / 941;
    isolation: isolate;
    background: var(--color-background);
  }

  .scene.lit {
    --ambient: 0.05;
  }

  .scene img {
    display: block;
    width: 100%;
    height: auto;
  }

  .shade,
  .glow {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .shade {
    background: rgb(1 9 17 / var(--ambient));
    transition: background-color 300ms ease;
  }

  .shade::after {
    content: '';
    position: absolute;
    inset: 0;
    opacity: 0;
    background: radial-gradient(
      ellipse var(--spot-width) var(--spot-height) at var(--spot-x)
        var(--spot-y),
      transparent 25%,
      rgb(0 6 15 / 56%) 100%
    );
    transition: opacity 260ms ease;
  }

  .highlighted .shade {
    background-color: rgb(1 9 17 / calc(var(--ambient) * 0.35));
  }

  .highlighted .shade::after {
    opacity: 1;
  }

  .glow {
    background: radial-gradient(ellipse at 66% 24%, #df9f391c, transparent 42%);
  }

  button {
    cursor: pointer;
    color: var(--color-text);
  }

  .hotspot {
    position: absolute;
    z-index: 1;
    display: grid;
    place-items: center;
    width: max(44px, var(--zone-width));
    height: max(44px, var(--zone-height));
    transform: translate(-50%, -50%);
  }

  .marker {
    display: grid;
    place-items: center;
    width: 1.65rem;
    height: 1.65rem;
    border: 1px solid var(--color-accent);
    border-radius: 50%;
    background: #071521e6;
    color: var(--color-accent);
    transition:
      background-color 220ms ease,
      color 220ms ease;
  }

  .current .marker,
  [aria-pressed='true'] .marker {
    color: var(--color-background);
    background: var(--color-accent);
  }

  .hotspot .label {
    position: absolute;
    top: calc(50% + 1.2rem);
    max-width: 100%;
    padding: 0.25rem 0.45rem;
    border-radius: 0.25rem;
    background: #071521f5;
    opacity: 0;
    text-align: center;
    font-size: 0.85rem;
    transition: opacity 220ms ease;
  }

  .hotspot.current .label {
    opacity: 1;
  }

  .compact-controls {
    display: none;
  }

  .panel-position:not([hidden]) {
    position: absolute;
    z-index: 2;
    right: clamp(1rem, 3vw, 3rem);
    bottom: clamp(1rem, 3vw, 3rem);
    width: min(28rem, 42%);
  }

  @media (max-width: 700px) {
    .compact-controls {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.5rem;
      padding: 0.75rem var(--container-gutter);
    }

    .compact-controls button {
      min-height: 44px;
      padding: 0.4rem;
      border-bottom: var(--border-thin);
      text-align: start;
      overflow-wrap: anywhere;
    }

    .compact-controls button.current,
    .compact-controls button[aria-pressed='true'] {
      border-color: var(--color-accent);
      color: var(--color-accent);
    }

    .hotspot.current .label {
      opacity: 0;
    }

    .panel-position:not([hidden]) {
      position: static;
      width: auto;
      margin-inline: var(--container-gutter);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .shade,
    .shade::after,
    .label,
    .marker {
      transition: none;
    }
  }
</style>
