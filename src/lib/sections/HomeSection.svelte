<script lang="ts">
  import Container from '../components/Container.svelte';
  import TextLink from '../components/TextLink.svelte';
  import { content, defaultLocale } from '../data/content';
  import { navigation } from '../data/navigation';
  const copy = content[defaultLocale].home;
  const section = navigation[0];
</script>

<section
  id={section.id}
  class="home section-viewport"
  aria-labelledby="home-title"
>
  <Container class="home__container">
    <div class="home__top technical-label">
      <span>Portfolio 2027</span><span>{copy.role}</span>
    </div>
    <div class="home__content">
      <div class="home__copy">
        <p class="technical-label accent-text">01 / {section.label}</p>
        <h1 id="home-title" class="type-monumental home__name">
          NICOLAS<span class="accent-text">.</span>
        </h1>
        <p class="home__tagline type-h2" lang="en">{section.subtitle}.</p>
        <p class="type-lead muted home__introduction">{copy.introduction}</p>
        <TextLink href={`#${navigation[1].id}`}>{copy.explore}</TextLink>
      </div>
      <div
        class="portrait-placeholder home__portrait"
        aria-label={copy.portrait}
        role="img"
      >
        <span class="placeholder-marker" aria-hidden="true">+</span><span
          class="technical-label"
        >
          {copy.portrait}
        </span>
      </div>
    </div>
    <div class="home__bottom technical-label">
      <span>01 / 06</span><span>Portfolio 2027</span>
    </div>
  </Container>
</section>
