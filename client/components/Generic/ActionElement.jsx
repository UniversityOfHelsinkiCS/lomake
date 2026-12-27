import { useSelector } from 'react-redux'
import TextField from '@mui/material/TextField'
import FormControl from '@mui/material/FormControl'
import FormControlLabel from '@mui/material/FormControlLabel'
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
      <FormControl>
        <FormControlLabel
          sx={{ alignItems: 'start', top: '-2em', margin: 2, color: 'red' }}
          label={t('formView:developmentArea')}
          value={title ?? ''}
          labelPlacement="start"
          control={
            <TextField data-cy={`${id}-development-area-${index}`} disabled id="title" rows={1} sx={{ width: 500 }} />
          }
        />
      </FormControl>
      <div className="form-textarea">
        <label>{t(form === formKeys.EVALUATION_PROGRAMMES ? 'formView:actions' : 'formView:requiredActions')}</label>
        {actions}
      </div>
    </div>
  )
}

export default ActionElement
