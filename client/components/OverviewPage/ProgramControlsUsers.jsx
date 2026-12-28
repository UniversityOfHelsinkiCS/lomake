import { useSelector } from 'react-redux'
import CheckIcon from '@mui/icons-material/Check'
import CloseIcon from '@mui/icons-material/Close'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import { useTranslation } from 'react-i18next'

const SwitchableBadge = ({ cyTag, currentAccess }) => {
  if (currentAccess) return <CheckIcon data-cy={cyTag} fontSize="medium" sx={{ color: 'green' }} />
  return <CloseIcon fontSize="medium" data-cy={cyTag} sx={{ color: 'red' }} />
}

const OwnerAccordionUserRow = ({ user, programme }) => {
  const read = user.access[programme] ? user.access[programme].read : false
  const write = user.access[programme] ? user.access[programme].write : false
  const admin = user.access[programme] ? user.access[programme].admin : false

  return (
    <TableRow key={user.id}>
      <TableCell sx={{ textAlign: 'center' }} width={3}>
        {`${user.lastname}, ${user.firstname}`}
      </TableCell>
      <TableCell sx={{ textAlign: 'center' }} width={4}>
        {user.email}
      </TableCell>
      <TableCell sx={{ textAlign: 'center' }} width={2}>
        <SwitchableBadge currentAccess={read} cyTag={`read-${user.uid}${read ? '' : '-false'}`} />
      </TableCell>
      <TableCell sx={{ textAlign: 'center' }}  width={2}>
        <SwitchableBadge currentAccess={write} cyTag={`write-${user.uid}${write ? '' : '-false'}`} />
      </TableCell>
      <TableCell sx={{ textAlign: 'center' }} width={2}>
        <SwitchableBadge currentAccess={admin} cyTag={`admin-${user.uid}${admin ? '' : '-false'}`} />
      </TableCell>
    </TableRow>
  )
}

const OwnerAccordionTable = ({ users, programme, t }) => {
  return (
    <TableContainer component={Paper} aria-label="owner-accordion-table">
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>{t('overview:name')}</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>{t('overview:view')}</TableCell>
            <TableCell>{t('overview:edit')}</TableCell>
            <TableCell>{t('overview:owner')}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.length === 0 ? (
            <TableRow>
              <TableCell></TableCell>
            </TableRow>
          ) : (
            users.map(user => <OwnerAccordionUserRow key={user.id} programme={programme} user={user} />)
          )}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

const OwnerAccordionUsers = ({ programme, joryIam }) => {
  const { t } = useTranslation()
  const users = useSelector(state => state.programmesUsers)

  if (!users.data || users.pending) return null

  // split jory members to their own table
  const otherUsers = []
  const joryMembers = users.data.reduce((members, user) => {
    if (user.iamGroups?.length > 0 && user.iamGroups.includes(joryIam)) {
      return members.concat([user])
    }
    otherUsers.push(user)
    return members
  }, [])

  joryMembers.sort((a, b) => a.lastname.localeCompare(b.lastname, 'fi'))
  otherUsers.sort((a, b) => a.lastname.localeCompare(b.lastname, 'fi'))

  return (
    <>
      <div style={{ margin: '3em' }}>
        <h2>{t('overview:userListJory')}</h2>
        <OwnerAccordionTable programme={programme} t={t} users={joryMembers} />
      </div>
      <div style={{ margin: '3em' }}>
        <h2>{t('overview:userListOthers')}</h2>
        <OwnerAccordionTable programme={programme} t={t} users={otherUsers} />
      </div>
    </>
  )
}

export default OwnerAccordionUsers
