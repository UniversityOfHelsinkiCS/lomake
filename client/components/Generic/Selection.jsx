import { useSelector } from 'react-redux'
import Divider from '@mui/material/Divider'
import Checkbox from '@mui/material/Checkbox'
import FormGroup from '@mui/material/FormGroup'
import FormControlLabel from '@mui/material/FormControlLabel'
import { useTranslation } from 'react-i18next'
import { colors } from '../../util/common'
import './Generic.scss'

const Selection = ({ id, label, description, required, number, extrainfo, options, lang }) => {
  const { t } = useTranslation()
  const fieldNameOptions = `${id}_selection`
  const fieldNameText = `${id}_text`
  const viewOnly = true

  const values = useSelector(({ form }) => form.data[fieldNameOptions])
  const selections = values ? JSON.parse(values) : null
  const otherText = useSelector(({ form }) => form.data[fieldNameText])
  const ids = Object.keys(options)

  return (
    <>
      <Divider />
      <div className="selection-area">
        <h3>
          {number}. {label} {required ? <span style={{ color: colors.red, marginLeft: '0.2em' }}>*</span> : null}
        </h3>
        <div className="selection-description">
          <p>{description}</p>
          <p className="form-question-extrainfo">{extrainfo}</p>
        </div>
        <h4>{t('formView:selectApplicable')}</h4>
        <div className="selection-group">
          <FormGroup>
            {ids.map(optionId => {
              return (
                <FormControlLabel
                  key={optionId}
                  control={
                    <Checkbox checked={selections ? selections[optionId] : false} disabled={viewOnly} id={optionId} />
                  }
                  label={options[optionId][lang]}
                  sx={{ fontSize: 16 }}
                />
              )
            })}
          </FormGroup>
          <div className="form-textarea">
            <label style={{ fontSize: 16 }}>{t('otherTextBox')}</label>
            {otherText ?? ''}
          </div>
        </div>
      </div>
    </>
  )
}

export default Selection
