<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAnchorAttributes } from 'svelte/elements';
  type Props = HTMLAnchorAttributes & { href: string; children: Snippet };
  let { href, children, ...rest }: Props = $props();
</script>

<a {href} class="text-link" {...rest}>
  {@render children()} <span aria-hidden="true">↗</span>
</a>
