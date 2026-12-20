<script lang="ts">
  import Container from '../components/Container.svelte';
  import SectionHeading from '../components/SectionHeading.svelte';
  import { content, defaultLocale } from '../data/content';
  import { navigation } from '../data/navigation';
  const copy = content[defaultLocale].skills;
  const section = navigation[2];
</script>

<section id={section.id} class="section" aria-labelledby="skills-title">
  <Container>
    <SectionHeading
      id="skills-title"
      identifier={`03 / ${section.label}`}
      title={section.subtitle}
      description={copy.description}
    />
    <div class="skills-layout section-content">
      <div class="skills-portrait">
        <img
          class="skills-portrait__layer"
          src={`${import.meta.env.BASE_URL}assets/portraits/skills-portrait.webp`}
          alt={copy.portrait}
          width="768"
          height="1024"
          loading="lazy"
          decoding="async"
        />
      </div>
      <ul class="editorial-list">
        {#each copy.areas as area, i (area)}<li>
            <span class="technical-label muted">0{i + 1}</span><span
              class="type-h3"
            >
              {area}
            </span>
          </li>{/each}
      </ul>
    </div>
  </Container>
</section>
