/* eslint-disable react-hooks/exhaustive-deps */

import { useState, useEffect } from 'react'
import FormControl from '@mui/material/FormControl'
import FormControlLabel from '@mui/material/FormControlLabel'
import Radio from '@mui/material/Radio'
import Input from '@mui/material/Input'
import Divider from '@mui/material/Divider'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import BasicRadio from './BasicRadio'

import './Generic.scss'

const AdvancedRadio = ({ id, label, description, required, extrainfo, radioOptions, advancedOptions }) => {
  const [state, setState] = useState({ firstValue: '', secondValue: '', thirdValue: '' })
  const dataFromRedux = useSelector(({ form }) => form.data[id] || '')
  const lang = useSelector(state => state.language)
  const { t } = useTranslation()
  const viewOnly = true

  useEffect(() => {
    const splitRadio = dataFromRedux.split('_-_')

    for (let i = 0; i < 3; i++) {
      if (!splitRadio[i]) {
        splitRadio[i] = ''
      }
    }
    setState({ firstValue: splitRadio[0], secondValue: splitRadio[1], thirdValue: splitRadio[2] })
  }, [dataFromRedux])

  const radioButtonLabels = radioOptions ? radioOptions[lang] : null
  return (
    <div className="form-advanced-radio-area">
      <Divider />
      <div className="question-title">
        <div style={{ maxWidth: '750px' }}>
          <h3>
            {label} {required ? <span className="question-required">*</span> : null}
          </h3>
        </div>
      </div>
      {description.length > 1 ? (
        <div className="advanced-radio-description">
          {description}
          <p className="form-question-extrainfo">{extrainfo}</p>
        </div>
      ) : (
        <div style={{ height: '1em' }} />
      )}
      {radioButtonLabels ? (
        <FormControl data-cy={`advanced-radio-${id}`} disabled={viewOnly} key={`advanced-radio-${id}`}>
          {radioButtonLabels.map(o => {
            return (
              <div key={`${id}-${o.id}`}>
                <FormControlLabel
                  control={<Radio checked={state.firstValue === o.id} disabled={viewOnly} name="radioGroup" />}
                  value={o.label}
                  label={o.label}
                />
                {o.id === 'teaching_or_other_research' && state.firstValue === 'teaching_or_other_research' ? (
                  <>
                    <BasicRadio
                      checked={state}
                      disabled={viewOnly}
                      handleOtherField={null}
                      id={id}
                      radioButtonLabels={advancedOptions[o.id][lang]}
                      type="advanced"
                    />
                    <div style={{ marginBottom: '1em' }} />
                  </>
                ) : null}
              </div>
            )
          })}
          {state.firstValue === 'other' ? (
            <Input
              disabled={viewOnly}
              placeholder={t('what')}
              size="small"
              style={{ width: '60%' }}
              value={state.secondValue}
            />
          ) : null}
        </FormControl>
      ) : (
        <p>Missing options</p>
      )}
      {}
    </div>
  )
}

export default AdvancedRadio
