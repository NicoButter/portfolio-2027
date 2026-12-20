<script lang="ts">
  import Container from '../components/Container.svelte';
  import SectionHeading from '../components/SectionHeading.svelte';
  import { content, defaultLocale } from '../data/content';
  import { navigation } from '../data/navigation';
  const copy = content[defaultLocale].about;
  const section = navigation[1];
</script>

<section
  id={section.id}
  class="section surface-midnight"
  aria-labelledby="about-title"
>
  <Container>
    <SectionHeading
      id="about-title"
      identifier={`02 / ${section.label}`}
      title={section.subtitle}
      description={copy.description}
    />
    <div class="about-layout section-content">
      <div
        class="portrait-placeholder about-portrait"
        role="img"
        aria-label={copy.portrait}
      >
        <span class="placeholder-marker" aria-hidden="true">+</span><span
          class="technical-label"
        >
          {copy.portrait}
        </span>
      </div>
      <div class="about-copy">
        <p class="type-h3">{copy.introduction}</p>
        <p class="type-body muted">{copy.journey}</p>
        <p class="type-body muted">{copy.philosophy}</p>
      </div>
    </div>
  </Container>
</section>
