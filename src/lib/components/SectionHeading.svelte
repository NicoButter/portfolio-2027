<script lang="ts">
  let {
    id,
    identifier,
    title,
    description,
  }: { id?: string; identifier?: string; title: string; description?: string } =
    $props();
</script>

<div class="section-heading">
  {#if identifier}<p class="technical-label section-heading__identifier">
      {identifier}
    </p>{/if}
  <div>
    <h2 {id} class="type-h2">{title}</h2>
    {#if description}<p class="section-heading__description type-body">
        {description}
      </p>{/if}
  </div>
</div>
