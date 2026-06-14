import { CheckCheckIcon, CircleX, ClockAlert, type Icon, LoaderCircle } from 'lucide-svelte'

import { type RunStatusType } from '$zod'

type RunStatusConfig = {
  label: string
  icon: typeof Icon // https://lucide.dev/guide/packages/lucide-svelte#types
  class: string
}

export const runStatusUiConfig: Record<RunStatusType, RunStatusConfig> = {
  RUNNING: {
    label: 'Running',
    icon: LoaderCircle,
    class: 'text-blue-600 animate-spin',
  },
  SUCCESS: {
    label: 'Success',
    icon: CheckCheckIcon,
    class: 'text-green-600',
  },
  FAIL: {
    label: 'Failed',
    icon: CircleX,
    class: 'text-red-600',
  },
  INFERRED_FAIL: {
    label: 'Timeout',
    icon: ClockAlert,
    class: 'text-red-600',
  },
}
