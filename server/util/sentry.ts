import { init as initSentry, httpIntegration, expressIntegration } from '@sentry/node'
import { inProduction } from '../../config/common.js'

const GIT_SHA = process.env.GIT_SHA ?? ''

const initializeSentry = () => {
  if (!inProduction) return

  initSentry({
    dsn: 'https://33826484e41156258524cf4c1209b38f@toska.it.helsinki.fi/26',
    environment: process.env.SENTRY_ENVIRONMENT,
    release: `lomake:${GIT_SHA}`,
    integrations: [httpIntegration({ breadcrumbs: true }), expressIntegration()],
    tracesSampleRate: 1.0,
  })
}

export default initializeSentry
