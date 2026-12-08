// import axios from 'axios'
// import { inProduction } from '../util/common.js'
// Just leave for now, as emails may still be sent soon
// const pateToken = process.env.PATE_API_TOKEN ?? ''
// const pateUrl = process.env.PATE_URL ?? ''

// const pateClient = axios.create({
//   baseURL: pateUrl,
//   params: {
//     token: pateToken,
//   },
// })

// const template = {
//   from: 'Tilannekuvalomake Robot',
// }

// const baseSettings = {
//   color: 'orange',
//   header: 'Sent by Tilannekuvalomake',
//   dryrun: false,
// }

// const sendEmail = async (options = {}) => {
//   if (!inProduction) throw new Error('Email sending is disabled in development mode.')
//   if (!pateToken) throw new Error('Email sending failed because pate token is missing.')
//   const result = await pateClient.post('/', options)
//   return result
// }
