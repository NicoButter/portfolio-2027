<script lang="ts">
  let {
    title,
    introduction,
    closeLabel,
    close,
  }: {
    title: string;
    introduction: string;
    closeLabel: string;
    close: () => void;
  } = $props();
</script>

<aside class="detail" aria-labelledby="lab-panel-title">
  <button type="button" onclick={close}>{closeLabel}</button>
  <h3 id="lab-panel-title" class="type-h3">{title}</h3>
  <p class="type-body">{introduction}</p>
</aside>

<style>
  .detail {
    display: grid;
    gap: 0.85rem;
    align-content: start;
    padding: clamp(1rem, 3vw, 2rem);
    border-block-start: 2px solid var(--color-accent);
    background: var(--color-surface-raised);
    box-shadow: 0 12px 28px #0005;
  }

  button {
    justify-self: end;
    min-height: 44px;
    padding-inline: 0.5rem;
    color: var(--color-accent);
    cursor: pointer;
  }
</style>
