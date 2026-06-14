import cron from 'node-cron'

import { markRunsAsFailed } from './mark-runs-as-failed'

const everyFiveMinutes = '*/5 * * * *'

cron.schedule(everyFiveMinutes, async () => {
  console.log('Running job: mark runs that have exceeded their max wait times as failed')
  await markRunsAsFailed()
})
