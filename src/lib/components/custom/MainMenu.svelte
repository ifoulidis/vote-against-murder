<script lang="ts">
  import * as NavigationMenu from '$lib/components/ui/navigation-menu/index.js'
  import { resolve } from '$app/paths'
</script>

<div
  class="fixed top-0 left-0 z-50 w-full border-b backdrop-blur supports-backdrop-filter:bg-white/60"
>
  <NavigationMenu.Root
    class="flex max-w-full justify-between max-h-14 bg-brand-500 text-secondary-200"
  >
    <NavigationMenu.List>
      <NavigationMenu.Item class="px-6 py-3 text-xl text-secondary-100">
        <NavigationMenu.Link>
          {#snippet child()}
            <a href={resolve('/', {})}> Bearing. </a>
          {/snippet}
        </NavigationMenu.Link>
      </NavigationMenu.Item>
    </NavigationMenu.List>
    <NavigationMenu.List class="flex items-center gap-4 px-6 py-3">
      <!-- Services -->
      <NavigationMenu.Item>
        <NavigationMenu.Link>
          {#snippet child()}
            <a
              href={resolve('/services', {})}
              class="hover:bg-accent hover:text-accent-foreground rounded-md px-3 py-2 text-sm font-medium transition-colors"
            >
              Services
            </a>
          {/snippet}
        </NavigationMenu.Link>
      </NavigationMenu.Item>

      <!-- Projects -->
      <NavigationMenu.Item>
        <NavigationMenu.Link>
          {#snippet child()}
            <a
              href={resolve('/projects', {})}
              class="hover:bg-accent hover:text-accent-foreground rounded-md px-3 py-2 text-sm font-medium transition-colors"
            >
              Projects
            </a>
          {/snippet}
        </NavigationMenu.Link>
      </NavigationMenu.Item>

      <!-- Clients -->
      <NavigationMenu.Item>
        <NavigationMenu.Link>
          {#snippet child()}
            <a
              href={resolve('/clients', {})}
              class="hover:bg-accent hover:text-accent-foreground rounded-md px-3 py-2 text-sm font-medium transition-colors"
            >
              Clients
            </a>
          {/snippet}
        </NavigationMenu.Link>
      </NavigationMenu.Item>

      <!-- Users -->
      <NavigationMenu.Item>
        <NavigationMenu.Link>
          {#snippet child()}
            <a
              href={resolve('/users', {})}
              class="hover:bg-accent hover:text-accent-foreground rounded-md px-3 py-2 text-sm font-medium transition-colors"
            >
              Users
            </a>
          {/snippet}
        </NavigationMenu.Link>
      </NavigationMenu.Item>
    </NavigationMenu.List>
  </NavigationMenu.Root>
</div>
