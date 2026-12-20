<script lang="ts">
  import { content, type Locale } from '../data/content';
  import type { Project } from '../data/projects';

  let { project, locale }: { project: Project; locale: Locale } = $props();
  const copy = $derived(content[locale].developments);
  const details = $derived(project.details?.[locale]);
  const base = import.meta.env.BASE_URL;
</script>

<div
  id="development-project"
  class="panel"
  aria-labelledby="development-project-title"
>
  {#key project.id}
    <div class="presentation">
      {#if project.logo}
        <img
          class="logo"
          src={base + project.logo.path}
          alt=""
          width={project.logo.width}
          height={project.logo.height}
        />
      {/if}
      <div>
        <h3 id="development-project-title" class="type-display">
          {project.name}
        </h3>
        <p class="type-body muted">{details?.description ?? copy.pending}</p>
        {#if details?.category || details?.status || project.technologies?.length}
          <dl>
            {#if details?.category}<div>
                <dt>{copy.category}</dt>
                <dd>{details.category}</dd>
              </div>{/if}
            {#if details?.status}<div>
                <dt>{copy.status}</dt>
                <dd>{details.status}</dd>
              </div>{/if}
            {#if project.technologies?.length}<div>
                <dt>{copy.technologies}</dt>
                <dd>{project.technologies.join(', ')}</dd>
              </div>{/if}
          </dl>
        {/if}
        {#if details?.links?.length}
          <ul>
            {#each details.links as link (link.href)}
              <li><a class="text-link" href={link.href}>{link.label}</a></li>
            {/each}
          </ul>
        {/if}
      </div>
      {#if details?.screenshots?.length}
        <ul class="screenshots">
          {#each details.screenshots as shot (shot.path)}
            <li>
              <img
                src={base + shot.path}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                loading="lazy"
                decoding="async"
              />
            </li>
          {/each}
        </ul>
      {/if}
    </div>
  {/key}
</div>

<style>
  .panel {
    display: grid;
    align-items: center;
    min-height: clamp(11rem, 24vw, 21rem);
    margin-top: 0.75rem;
    padding: clamp(1.25rem, 5vw, 4rem);
    border-bottom: var(--border-thin);
    background:
      radial-gradient(ellipse at 10% 60%, #005bff19, transparent 70%),
      var(--color-background);
    overflow-wrap: anywhere;
  }

  .presentation {
    display: grid;
    gap: 1rem;
    animation: arrive 160ms ease-out both;
  }

  .presentation p {
    margin-top: 0.75rem;
  }

  .logo {
    max-width: min(100%, 12rem);
  }

  img {
    display: block;
    height: auto;
  }

  dl,
  .screenshots {
    display: grid;
    gap: 0.75rem;
    margin-block: 0.75rem;
  }

  dt {
    font-weight: 600;
  }

  @keyframes arrive {
    from {
      opacity: 0.6;
      transform: translateY(3px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .presentation {
      animation: none;
    }
  }
</style>
