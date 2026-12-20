<script lang="ts">
  import Container from '../components/Container.svelte';
  import SectionHeading from '../components/SectionHeading.svelte';
  import { content, defaultLocale } from '../data/content';
  import { navigation } from '../data/navigation';
  const copy = content[defaultLocale].lab;
  const section = navigation[4];
</script>

<section id={section.id} class="section" aria-labelledby="lab-title">
  <Container>
    <SectionHeading
      id="lab-title"
      identifier={`05 / ${section.label}`}
      title={section.subtitle}
      description={copy.description}
    />
    <ul class="lab-list section-content">
      {#each copy.areas as area, i (area)}<li>
          <span class="technical-label accent-text">0{i + 1} /</span><span
            class="type-h3"
          >
            {area}
          </span>
        </li>{/each}
    </ul>
  </Container>
</section>
