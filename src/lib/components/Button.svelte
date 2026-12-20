<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  type Props = HTMLButtonAttributes & {
    variant?: 'primary' | 'secondary' | 'text';
    children: Snippet;
  };
  let {
    variant = 'primary',
    type = 'button',
    children,
    ...rest
  }: Props = $props();
</script>

<button {type} class={`button button--${variant}`} {...rest}>
  {@render children()}
</button>
