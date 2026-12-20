<script lang="ts">
  import Button from './lib/components/Button.svelte';
  import Container from './lib/components/Container.svelte';
  import SectionHeading from './lib/components/SectionHeading.svelte';
  import TextLink from './lib/components/TextLink.svelte';
  import { content, defaultLocale } from './lib/data/content';

  const copy = content[defaultLocale];
  let count = $state(0);
  let resetMessage = $state(false);
  const typeClasses = [
    'type-monumental',
    'type-display',
    'type-h1',
    'type-h2',
    'type-h3',
    'type-lead',
    'type-body',
    'type-secondary',
    'technical-label',
  ];
  const typeNames = [
    'Monumental',
    'Display',
    'H1',
    'H2',
    'H3',
    'Lead',
    'Body',
    'Secondary',
    'Technical',
  ];
  const colors = [
    { name: 'Obsidian', value: '#040B15', token: 'obsidian' },
    { name: 'Midnight', value: '#0A1422', token: 'midnight' },
    { name: 'Deep Navy', value: '#101E30', token: 'deep-navy' },
    { name: 'Electric', value: '#005BFF', token: 'electric' },
    { name: 'Cyber Cyan', value: '#00D9FF', token: 'cyan' },
    { name: 'Steel Blue', value: '#3078D4', token: 'steel' },
    { name: 'Titanium', value: '#F5F8FC', token: 'titanium' },
    { name: 'Silver', value: '#A5B4C8', token: 'silver' },
    { name: 'Graphite', value: '#62748A', token: 'graphite' },
  ];
</script>

<svelte:head><meta name="description" content={copy.intro} /></svelte:head>

<main>
  <section class="intro section-viewport">
    <Container>
      <div class="intro__top technical-label">
        <span>Portfolio 2027</span><span>{copy.eyebrow}</span>
      </div>
      <div class="intro__body">
        <p class="technical-label accent-text">{copy.index}</p>
        <h1 class="intro__name type-monumental">
          Nicolas<span class="accent-text">.</span>
        </h1>
        <p class="intro__tagline type-h2" lang="en">Beyond the Interface.</p>
        <div class="intro__bottom">
          <p class="type-lead">{copy.intro}</p>
          <TextLink href="#typography">{copy.explore}</TextLink>
        </div>
      </div>
      <div class="intro__foot technical-label">
        <span>01 / 04</span><span>{copy.foundationsLabel}</span>
      </div>
    </Container>
  </section>

  <section class="section surface-midnight" aria-labelledby="foundation-title">
    <Container>
      <div class="manifesto">
        <p class="technical-label accent-text">01 / {copy.index}</p>
        <div>
          <h2 id="foundation-title" class="type-display">{copy.foundation}</h2>
          <p class="type-lead muted measure">{copy.foundationDescription}</p>
        </div>
      </div>
    </Container>
  </section>

  <section class="section" id="typography">
    <Container>
      <SectionHeading
        identifier={copy.typographyLabel}
        title={copy.typography}
        description={copy.typographyDescription}
      />
      <div class="type-list">
        {#each copy.typeSamples as sample, i (sample)}
          <div class="type-row">
            <span class="technical-label muted">{typeNames[i]}</span>
            <p class={typeClasses[i]}>{sample}</p>
          </div>
        {/each}
      </div>
    </Container>
  </section>

  <section class="section surface-midnight">
    <Container>
      <SectionHeading
        identifier={copy.colorLabel}
        title={copy.colors}
        description={copy.colorsDescription}
      />
      <div class="palette">
        {#each colors as color (color.token)}
          <div class="swatch">
            <div class={`swatch__color swatch__color--${color.token}`}></div>
            <p>{color.name}</p>
            <p class="technical-label muted">{color.value}</p>
          </div>
        {/each}
      </div>
      <div class="surface-heading">
        <h3 class="type-h3">{copy.surfaces}</h3>
        <p class="type-body muted">{copy.surfacesDescription}</p>
      </div>
      <div class="surface-grid">
        {#each copy.surfaceLabels as label, i (label)}<div
            class={[
              'surface-card',
              i === 0 && 'surface-card--base',
              i === 2 && 'surface-card--raised',
            ]}
          >
            <span class="technical-label">0{i + 1} / {label}</span>
          </div>{/each}
      </div>
    </Container>
  </section>

  <section class="section">
    <Container>
      <SectionHeading
        identifier={copy.interactionLabel}
        title={copy.interactions}
        description={copy.interactionsDescription}
      />
      <div class="interaction-panel">
        <div class="button-group">
          <Button
            onclick={() => {
              count += 1;
              resetMessage = false;
            }}
          >
            {copy.primary}
          </Button>
          <Button
            variant="secondary"
            onclick={() => {
              count = 0;
              resetMessage = true;
            }}
          >
            {copy.secondary}
          </Button>
          <Button
            variant="text"
            onclick={() =>
              document.getElementById('typography')?.scrollIntoView()}
          >
            {copy.textButton}
          </Button>
          <Button disabled>{copy.disabled}</Button>
        </div>
        <p class="technical-label muted" aria-live="polite">
          {copy.counter}: {count}{resetMessage ? ` — ${copy.reset}` : ''}
        </p>
        <TextLink href="#typography">{copy.explore}</TextLink>
      </div>
      <footer class="footer technical-label muted">
        <span>{copy.endnote}</span><span>2027 / NICOLAS</span>
      </footer>
    </Container>
  </section>
</main>
