<script lang="ts">
  import type { Project } from '../data/projects';

  let {
    projects,
    active,
    label,
    select,
  }: {
    projects: readonly Project[];
    active: string;
    label: string;
    select: (project: Project) => void;
  } = $props();
</script>

<ul class="selector" aria-label={label} role="list">
  {#each projects as project (project.id)}
    <li>
      <button
        type="button"
        aria-pressed={active === project.id}
        aria-controls="development-project"
        onclick={() => select(project)}
        onpointerenter={(event) => {
          if (event.pointerType === 'mouse') select(project);
        }}
      >
        {#if project.logo}
          <img
            src={import.meta.env.BASE_URL + project.logo.path}
            alt={project.name}
            width={project.logo.width}
            height={project.logo.height}
            loading="lazy"
          />
        {:else}
          {project.name}
        {/if}
      </button>
    </li>
  {/each}
</ul>

<style>
  .selector {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.3rem 0.75rem;
    margin-block: clamp(1rem, 4vw, 3.5rem) 0;
  }

  @media (min-width: 560px) {
    .selector {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }

  @media (min-width: 900px) {
    .selector {
      grid-template-columns: repeat(7, minmax(0, 1fr));
    }
  }

  button {
    width: 100%;
    min-height: 3.5rem;
    padding: 0.55rem 0.2rem;
    border-bottom: 2px solid var(--color-border);
    color: var(--color-text-secondary);
    font: 600 clamp(0.875rem, 1.5vw, 1.1rem) / 1.15 var(--font-display);
    cursor: pointer;
    overflow-wrap: anywhere;
    transition:
      color var(--duration-fast),
      border-color var(--duration-fast),
      background-color var(--duration-fast);
  }

  button[aria-pressed='true'] {
    color: var(--color-text);
    border-bottom-color: var(--color-accent);
    background: linear-gradient(0deg, #00cfff12, transparent);
  }

  img {
    width: auto;
    height: auto;
    max-width: 100%;
    max-height: 2.25rem;
    margin: auto;
  }
</style>
