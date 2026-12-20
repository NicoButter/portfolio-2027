<script lang="ts">
  import Container from '../components/Container.svelte';
  import SectionHeading from '../components/SectionHeading.svelte';
  import { content, defaultLocale, contactChannels } from '../data/content';
  import { navigation } from '../data/navigation';
  const copy = content[defaultLocale].contact;
  const section = navigation[5];
</script>

<section
  id={section.id}
  class="section surface-midnight"
  aria-labelledby="contact-title"
>
  <Container>
    <SectionHeading
      id="contact-title"
      identifier={`06 / ${section.label}`}
      title={section.subtitle}
      description={copy.description}
    />
    <div class="contact-content section-content">
      <p class="type-display">{copy.invitation}</p>
      <div>
        <p class="type-body muted">{copy.pending}</p>
        <ul class="contact-list">
          {#each contactChannels as channel (channel)}<li
              class="technical-label"
            >
              {channel}
            </li>{/each}
        </ul>
      </div>
    </div>
    <footer class="footer technical-label muted">
      <span>Portfolio 2027</span><span>Nicolas</span>
    </footer>
  </Container>
</section>
