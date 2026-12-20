<script lang="ts">
  import Container from '../components/Container.svelte';
  import { content, defaultLocale } from '../data/content';
  import { navigation } from '../data/navigation';

  const copy = content[defaultLocale].home;
  const section = navigation[0];
  const portrait = `${import.meta.env.BASE_URL}assets/portraits/hero-nicolas.webp`;
</script>

<section id={section.id} class="home" aria-labelledby="home-title">
  <img
    class="home__image"
    src={portrait}
    width="1672"
    height="941"
    alt=""
    fetchpriority="high"
    decoding="async"
  />
  <div class="home__shade" aria-hidden="true"></div>
  <Container class="home__container">
    <div class="home__copy">
      <p class="home__eyebrow technical-label">PORTFOLIO / 2027</p>
      <h1 id="home-title" class="home__title type-display">
        <span class="visually-hidden">Nicolas Butterfield — </span><span
          lang="en"
        >
          {section.subtitle}.
        </span>
      </h1>
      <p class="home__description type-lead">{copy.introduction}</p>
      <p class="home__role technical-label" lang="en">{copy.role}</p>
      <a class="home__cta" href={`#${navigation[1].id}`}>
        {copy.explore}<span aria-hidden="true">→</span>
      </a>
    </div>
    <ul class="home__themes" aria-label={copy.themes.join(', ')}>
      {#each copy.themes as theme (theme)}
        <li>{theme}</li>
      {/each}
    </ul>
    <div class="home__scroll technical-label" aria-hidden="true">
      <span>{copy.scroll}</span><span class="home__scroll-line"></span>
    </div>
  </Container>
</section>
