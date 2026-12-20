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
    />
    <div class="about-layout section-content">
      <div class="about-portrait">
        <img
          src={`${import.meta.env.BASE_URL}assets/portraits/about-nicolas.webp`}
          alt={copy.portrait}
          width="1122"
          height="1402"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div class="about-copy">
        <p class="type-h3">{copy.introduction}</p>
        {#each copy.paragraphs as paragraph (paragraph)}
          <p class="type-body muted">{paragraph}</p>
        {/each}
        <p class="type-lead about-conclusion">{copy.conclusion}</p>
      </div>
    </div>
  </Container>
</section>
