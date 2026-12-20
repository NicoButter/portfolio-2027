<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { content, defaultLocale } from '../data/content';
  import { navigation, type SectionId } from '../data/navigation';

  const copy = content[defaultLocale].navigation;
  let active = $state<SectionId>(navigation[0].id);
  let open = $state(false);
  let progress = $state(0);
  let menuButton: HTMLButtonElement;
  let frame = 0;

  function closeMenu(restoreFocus = false) {
    open = false;
    if (restoreFocus)
      void tick().then(() => menuButton?.focus({ preventScroll: true }));
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      closeMenu(true);
    }
  }

  onMount(() => {
    const sections = navigation.map((item) => document.getElementById(item.id));
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const scrollable = Math.max(0, root.scrollHeight - root.clientHeight);
      progress =
        scrollable > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollable))
          : 0;
      const threshold = Math.min(window.innerHeight * 0.35, 220);
      let current = navigation[0].id;
      for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        if (section && section.getBoundingClientRect().top <= threshold)
          current = navigation[i].id;
      }
      if (scrollable > 0 && window.scrollY >= scrollable - 2)
        current = navigation[navigation.length - 1].id;
      active = current;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const handleResize = () => {
      if (window.matchMedia('(min-width: 901px)').matches) closeMenu();
      schedule();
    };
    const observer =
      typeof ResizeObserver === 'undefined'
        ? undefined
        : new ResizeObserver(schedule);
    observer?.observe(document.documentElement);
    observer?.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', handleResize);
    window.addEventListener('hashchange', schedule);
    document.addEventListener('keydown', handleKeydown);
    schedule();
    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('hashchange', schedule);
      document.removeEventListener('keydown', handleKeydown);
    };
  });
</script>

<header class="site-header">
  <nav class="main-nav" aria-label={copy.label}>
    <div class="main-nav__bar">
      <a
        class="main-nav__identity"
        href={`#${navigation[0].id}`}
        aria-label={copy.home}
        onclick={() => closeMenu()}
      >
        N<span>.</span>
      </a>
      <ul class="main-nav__desktop" lang="en">
        {#each navigation as item (item.id)}
          <li>
            <a
              href={`#${item.id}`}
              class={active === item.id ? 'main-nav__link--active' : undefined}
              aria-current={active === item.id ? 'location' : undefined}
            >
              {item.label}
            </a>
          </li>
        {/each}
      </ul>
      <button
        class="main-nav__toggle"
        type="button"
        bind:this={menuButton}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? copy.close : copy.open}
        onclick={() => {
          open = !open;
        }}
      >
        <span aria-hidden="true">{open ? '×' : '☰'}</span>
      </button>
    </div>
    <div id="mobile-navigation" class="main-nav__mobile" hidden={!open}>
      {#if open}
        <ul lang="en">
          {#each navigation as item (item.id)}
            <li>
              <a
                href={`#${item.id}`}
                class={active === item.id
                  ? 'main-nav__link--active'
                  : undefined}
                aria-current={active === item.id ? 'location' : undefined}
                onclick={() => closeMenu(true)}
              >
                {item.label}
              </a>
            </li>
          {/each}
        </ul>
      {/if}
    </div>
    <div class="main-nav__progress" aria-hidden="true">
      <div style:transform={`scaleX(${progress})`}></div>
    </div>
  </nav>
</header>
