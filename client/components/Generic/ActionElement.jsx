import { useSelector } from 'react-redux'
import Typography from '@mui/material/Typography'
import { useTranslation } from 'react-i18next'
import './Generic.scss'
import { formKeys } from '../../../config/data'

const ActionElement = ({ id, form, index }) => {
  const { t } = useTranslation()
  const fieldName = `${id}-${index}-text`
  const actionPoint = useSelector(({ form }) => form.data[fieldName] ?? { title: '', actions: '' })
  const { title, actions } = actionPoint

  return (
    <div key={index}>
      <Typography variant="h4" data-cy={`${id}-development-area-${index}`}>
        {title ?? ''}
      </Typography>
      <div className="form-textarea">
        <label>{t(form === formKeys.EVALUATION_PROGRAMMES ? 'formView:actions' : 'formView:requiredActions')}</label>
        {actions}
      </div>
    </div>
  )
}

export default ActionElement
