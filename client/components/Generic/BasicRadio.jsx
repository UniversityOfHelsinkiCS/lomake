import React from 'react'
import FormControl from '@mui/material/FormControl'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormGroup from '@mui/material/FormGroup'
import Radio from '@mui/material/Radio'
import Tooltip from '@mui/material/Tooltip'
import Input from '@mui/material/Input'
import { useTranslation } from 'react-i18next'
import './Generic.scss'

const BasicRadio = ({ id, radioButtonLabels, direction, viewOnly, type, checked, hidePopup }) => {
  const { t } = useTranslation()

  const isChecked = value => {
    return type === 'choose' ? checked === value : checked.secondValue === value
  }

  return (
    <div>
      {radioButtonLabels ? (
        <div data-cy={`${type}-basic-radio-${id}`} style={direction === 'horizontal' ? { display: 'flex' } : null}>
          {radioButtonLabels.map(o => {
            let toolTipText = ''
            if (o.id === 'first') {
              toolTipText = `${t('formView:stronglyDisagree')}`
            } else if (o.id === 'second') {
              toolTipText = `${t('formView:partiallyDisagree')}`
            } else if (o.id === 'third') {
              toolTipText = `${t('formView:neitherNor')}`
            } else if (o.id === 'fourth') {
              toolTipText = `${t('formView:partiallyAgree')}`
            } else if (o.id === 'fifth') {
              toolTipText = `${t('formView:stronglyAgree')}`
            } else if (o.id === 'idk') {
              toolTipText = t('formView:doNotKnow')
            }
            return (
              <React.Fragment key={o.id}>
                {!hidePopup ? (
                  <Tooltip title={<p>{toolTipText}</p>} position="bottom center">
                    <FormControl>
                      <FormControlLabel
                        disabled={viewOnly}
                        key={`basic-radio-${id}-${o.id}`}
                        sx={
                          direction !== 'horizontal'
                            ? { display: 'flex', marginBottom: '0.2em' }
                            : { marginLeft: '2em', textAlign: 'center' }
                        }
                        control={
                          <Radio
                            checked={isChecked(o.id)}
                            disabled={viewOnly}
                            name="basic-radio"
                            sx={{ display: 'flex', alignItems: 'center' }}
                          />
                        }
                        value={o.label}
                        label={o.label}
                      />
                    </FormControl>
                  </Tooltip>
                ) : (
                  <FormControl>
                    <FormControlLabel
                      disabled={viewOnly}
                      key={`basic-radio-${id}-${o.id}`}
                      sx={
                        direction !== 'horizontal'
                          ? { display: 'flex', marginBottom: '0.2em' }
                          : { marginLeft: '2em', textAlign: 'center' }
                      }
                      control={
                        <Radio
                          checked={isChecked(o.id)}
                          disabled={viewOnly}
                          name="basic-radio"
                          sx={{ display: 'flex', alignItems: 'center' }}
                        />
                      }
                      value={o.label}
                      label={o.label}
                    />
                  </FormControl>
                )}
              </React.Fragment>
            )
          })}
          {checked.secondValue === 'other' ? (
            <FormGroup>
              <Input
                data-cy={`${type}-basic-input-other-field`}
                disabled={viewOnly}
                placeholder={t('what')}
                size="small"
                sx={{ width: '60%' }}
                value={checked.thirdValue}
                version="degree-reform"
              />
            </FormGroup>
          ) : null}
        </div>
      ) : (
        <p>Missing options</p>
      )}
    </div>
  )
}

export default BasicRadio
