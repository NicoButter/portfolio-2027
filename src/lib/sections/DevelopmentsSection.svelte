<script lang="ts">
  import Container from '../components/Container.svelte';
  import SectionHeading from '../components/SectionHeading.svelte';
  import { content, defaultLocale, projectNames } from '../data/content';
  import { navigation } from '../data/navigation';
  const copy = content[defaultLocale].developments;
  const section = navigation[3];
</script>

<section
  id={section.id}
  class="section surface-midnight"
  aria-labelledby="developments-title"
>
  <Container>
    <SectionHeading
      id="developments-title"
      identifier={`04 / ${section.label}`}
      title={section.subtitle}
      description={copy.description}
    />
    <div class="brand-layout section-content">
      <div>
        <p class="technical-label accent-text">
          Vetrabyte / Software development
        </p>
        <h3 class="type-display brand-name">Vetrabyte</h3>
        <p class="type-lead muted measure">{copy.brand}</p>
      </div>
      <div class="logo-placeholder" role="img" aria-label={copy.logo}>
        <span class="placeholder-marker" aria-hidden="true">+</span><span
          class="technical-label"
        >
          {copy.logo}
        </span>
      </div>
    </div>
    <div class="project-area">
      <div>
        <p class="technical-label accent-text">01 / {copy.featured}</p>
        <h3 class="type-h3">{copy.featured}</h3>
        <p class="muted type-body">{copy.pending}</p>
      </div>
      <div>
        <p class="technical-label accent-text">02 / {copy.catalog}</p>
        <h3 class="type-h3">{copy.catalog}</h3>
        <ul class="project-list">
          {#each projectNames as project (project)}<li>{project}</li>{/each}
        </ul>
      </div>
    </div>
  </Container>
</section>
