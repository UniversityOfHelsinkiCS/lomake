import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import './Generic.scss'

const OrderSelection = ({ label, description, extrainfo, lang, options }) => {
  const { t } = useTranslation()
  const values = useSelector(({ form }) => form.data.used_systems_selection)
  const selections = values ? JSON.parse(values) : null
  const otherText = useSelector(({ form }) => form.data.used_systems_text) ?? ''

  const orderFromD = useSelector(({ form }) => form.data.used_systems_usefullness_order) ?? ''
  const systemList = orderFromD ? orderFromD.split(';;') : []

  const getLabel = id => {
    if (Object.keys(options).includes(id)) {
      return options[id][lang]
    }
    return id
  }

  const noAnswers = !otherText && (!selections || (selections && !Object.values(selections).some(value => value)))

  return (
    <div className="ordering-area">
      <h4>
        <span>{label} </span>
      </h4>
      <div className="ordering-description">
        <p>{description}</p>
        <p className="form-question-extrainfo">{extrainfo}</p>
      </div>
      {noAnswers ? (
        <h4 className="no-selections">{t('formView:noSystemsSelected')}</h4>
      ) : (
        <Paper sx={{ padding: 1 }}>
          <Typography variant="light">{t('formView:mostUseful')}</Typography>
          <div className="ordered-systems">
            <p>
              <b>1.</b> {systemList[0] ? getLabel(systemList[0]) : ''}
            </p>
            <p>
              <b>2.</b> {systemList[1] ? getLabel(systemList[1]) : ''}
            </p>
            <p>
              <b>3.</b> {systemList[2] ? getLabel(systemList[2]) : ''}
            </p>
          </div>
        </Paper>
      )}
    </div>
  )
}

export default OrderSelection
