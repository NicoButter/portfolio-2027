<script lang="ts">
  import { portraitFragments } from '../data/skills-portrait';

  let { alt }: { alt: string } = $props();
  const src = `${import.meta.env.BASE_URL}assets/portraits/skills-portrait.webp`;
  const fragments = portraitFragments.map(({ id, vertices }) => ({
    id,
    clipPath: `polygon(${vertices.map(([x, y]) => `${x}% ${y}%`).join(', ')})`,
  }));
</script>

<div class="portrait">
  <img
    class="layer"
    data-portrait-master
    {src}
    {alt}
    width="768"
    height="1024"
    loading="lazy"
    decoding="async"
  />
  <div class="fragments" data-portrait-fragments aria-hidden="true">
    {#each fragments as fragment (fragment.id)}
      <div class="fragment" data-fragment={fragment.id}>
        <img
          class="layer"
          {src}
          alt=""
          width="768"
          height="1024"
          loading="lazy"
          decoding="async"
          style:clip-path={fragment.clipPath}
        />
      </div>
    {/each}
  </div>
</div>

<style>
  .portrait {
    position: relative;
    width: 100%;
    aspect-ratio: 3 / 4;
  }

  .layer,
  .fragments {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  .layer {
    display: block;
    object-fit: contain;
  }

  .fragment {
    position: absolute;
    inset: 0;
    filter: drop-shadow(0 2px 4px rgb(0 0 0 / 75%))
      drop-shadow(0 0 2px rgb(52 221 255 / var(--fragment-light, 0)));
  }

  .fragments {
    perspective: 850px;
    opacity: 0;
    pointer-events: none;
  }
</style>
