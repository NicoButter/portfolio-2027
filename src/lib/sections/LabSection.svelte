<script lang="ts">
  import Container from '../components/Container.svelte';
  import LabScene from '../components/LabScene.svelte';
  import { defaultLocale, type Locale } from '../data/content';
  import { labContent } from '../data/lab';
  import { navigation } from '../data/navigation';

  let { locale = defaultLocale }: { locale?: Locale } = $props();
  const copy = $derived(labContent[locale]);
</script>

<section
  id={navigation[4].id}
  lang={locale}
  class="section lab"
  aria-labelledby="lab-title"
>
  <Container>
    <header>
      <h2 id="lab-title" class="type-display" lang="en">
        LAB — WHERE IDEAS BEGIN
      </h2>
      <p class="type-lead muted">{copy.description}</p>
      <p class="technical-label accent-text">{copy.instruction}</p>
    </header>
  </Container>
  <LabScene {locale} />
</section>

<style>
  .lab {
    background: var(--color-background);
  }

  header {
    display: grid;
    gap: 0.9rem;
    padding-bottom: clamp(1rem, 3vw, 2.5rem);
  }

  h2 {
    overflow-wrap: anywhere;
  }
</style>
