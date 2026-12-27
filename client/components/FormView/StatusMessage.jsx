import { Typography } from '@mui/material'
import Alert from '@mui/material/Alert'
import { useTranslation } from 'react-i18next'

const StatusMessage = () => {
  const { t } = useTranslation()
  return (
    <Alert data-cy="deadline-passed-notice" severity="info">
      <Typography variant="h3">{t('formView:status:deadlinePassed')}</Typography>
    </Alert>
  )
}

export default StatusMessage
