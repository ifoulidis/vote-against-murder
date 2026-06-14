<script lang="ts">
  interface Props {
    metadata?: string
    value: string
  }

  let { value, metadata }: Props = $props()
</script>

<div class="flex flex-col leading-tight">
  <p class="text-foreground font-semibold">{value}</p>
  <p class="text-muted-foreground text-xs">{metadata}</p>
</div>
