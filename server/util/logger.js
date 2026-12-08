/* eslint-disable import-x/no-named-as-default-member */
import winston from 'winston'
import LokiTransport from 'winston-loki'
import { inProduction } from '../../config/common.js'

const { combine, timestamp, printf, splat, errors } = winston.format

const transports = []

const levels = {
  error: 0,
  warn: 1,
  info: 2,
  http: 3,
  verbose: 4,
  debug: 5,
  silly: 6,
}

const printFormat = printf(({ level, message, timestamp, userAgent, userId, mockingAs, stack }) => {
  const logMessage = `${timestamp} ${levels[level]}: ${message}`
  const userAgentString = `${JSON.stringify({ userAgent: userAgent ?? '', userId: userId ?? '', level })}`
  const mocking = mockingAs ? JSON.stringify({ mockingAs }) : ''
  const errorStack = stack ? JSON.stringify(stack) : ''
  return logMessage + ' ' + userAgentString + ' ' + mocking + '\n' + errorStack
})

transports.push(
  new winston.transports.Console({
    level: inProduction ? 'info' : 'debug',
    format: combine(splat(), errors({ stack: true }), timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), printFormat),
  })
)
if (inProduction) {
  transports.push(
    new LokiTransport({
      host: 'http://loki-svc.toska-lokki.svc.cluster.local:3100',
      labels: { app: 'lomake', environment: process.env.NODE_ENV ?? 'production' },
    })
  )
}

const logger = winston.createLogger({ transports })

export default logger
