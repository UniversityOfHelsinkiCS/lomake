/* eslint-disable @typescript-eslint/require-await */
import logger from '../util/logger.js'
import lastRestart from '../util/lastRestart.js'
import { isAdmin } from '../util/common.js'
import User from '../models/user.js'

const { getLastRestart } = lastRestart

const getCurrentUser = async (req, res) => {
  if (req.user && !req.headers['x-admin-logged-in-as']) {
    try {
      const now = new Date()
      await User.update(
        { lastLogin: now },
        {
          where: {
            uid: req.user.uid,
          },
        }
      )
    } catch (error) {
      logger.error(`Failed to update the last login for user: ${req.user.uid}`)
    }
  }

  if (isAdmin(req.user)) {
    const lastRestart = getLastRestart()
    const response =
      typeof req.user.toJSON === 'function' ? { ...req.user.toJSON(), lastRestart } : { ...req.user, lastRestart }

    return res.send(response)
  }

  return res.send(req.user)
}

const getLogoutUrl = async (req, res) => {
  try {
    const logoutUrl = req.headers.shib_logout_url || req.headers.logout_url
    const { returnUrl } = req.body
    if (logoutUrl) {
      return res
        .status(200)
        .set('Cache-Control', 'no-store')
        .send({ logoutUrl: `${logoutUrl}?return=${returnUrl ?? ''}` })
        .end()
    }
    return res
      .status(200)
      .set('Cache-Control', 'no-store')
      .send({ logoutUrl: returnUrl || '' })
      .end()
  } catch (error) {
    logger.error(`Logout: ${error}`)
    return res.status(500).json({ message: `Error with logout ${error}` })
  }
}

const getAllUsers = async (_, res) => {
  try {
    const users = await User.findAll({})
    res.json(users)
  } catch (e) {
    logger.error(e)
    res.status(500).json({ error: 'Database error' })
  }
}

const getProgrammesUsers = async (req, res) => {
  try {
    const users = await User.findAll({})
    const { programme } = req.params

    const filteredUsers = users.filter(u => u.access[programme])

    return res.json(filteredUsers)
  } catch (e) {
    logger.error(e)
    return res.status(500).json({ error: 'Database error' })
  }
}

export default { getCurrentUser, getLogoutUrl, getAllUsers, getProgrammesUsers }
