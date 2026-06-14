import { WebClient } from '@slack/web-api'

import { env } from '$env/dynamic/private'

function getClient() {
  return new WebClient(env.SLACK_TOKEN)
}

export async function postToSupportChannel(text: string): Promise<void> {
  if (!env.SLACK_TOKEN || !env.SLACK_SUPPORT_CHANNEL_ID) {
    console.warn('Slack notification skipped: SLACK_TOKEN or SLACK_SUPPORT_CHANNEL_ID is not set')
    return
  }
  try {
    await getClient().chat.postMessage({ channel: env.SLACK_SUPPORT_CHANNEL_ID, text })
    console.log('Slack notification sent:', text)
  } catch (err) {
    console.error('Slack notification failed:', err)
  }
}
