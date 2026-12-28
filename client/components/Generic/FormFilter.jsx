/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Select from '@mui/material/Select'
import InputLabel from '@mui/material/InputLabel'
import FormControl from '@mui/material/FormControl'
import MenuItem from '@mui/material/MenuItem'
import { useTranslation } from 'react-i18next'
import { setForm } from '../../redux/filterReducer'
import './Generic.scss'

const FormFilter = ({ version = null, comparison = false }) => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const [options, setOptions] = useState([
    { text: t('yearlyAssessment'), value: 1 },
    { text: t('common:formFilter:evaluation'), value: 4 },
    { text: t('evaluationFaculty'), value: 5 },
    { text: t('metaevaluation'), value: 7 },
    { text: t('common:facultymonitoring'), value: 8 },
  ])

  const filterForm = useSelector(({ filters }) => filters.form)

  useEffect(() => {
    if (version === 'compareByFaculty') {
      const filteredOptions = options.filter(option => option.value !== 5 && option.value !== 7 && option.value !== 8)
      setOptions(filteredOptions)
    }
  }, [])

  const handleChange = event => {
    dispatch(setForm(event.target.value))
  }

  if (comparison)
    return (
      <div className="year-filter-small">
        <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
          <InputLabel id="select-form">{t('chooseForm')}</InputLabel>
          <label style={{ paddingRight: '1em' }}>{t('chooseForm')}</label>
          <Select
            className="button basic gray"
            data-cy="form-filter"
            onChange={handleChange}
            aria-label="choose-form"
            value={filterForm}
            sx={{ fontSize: 16 }}
          >
            {options.map(option => {
              return (
                <MenuItem sx={{ fontSize: 16 }} key={option.value} value={option.value}>
                  {option.text}
                </MenuItem>
              )
            })}
          </Select>
        </FormControl>
      </div>
    )

  return (
    <div className={filterForm !== 4 ? `form-filter-small` : `form-filter-small-${filterForm}`}>
      <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="select-form">{t('chooseForm')}</InputLabel>
        <Select
          labelId="form-filter"
          data-cy="form-filter"
          value={filterForm}
          sx={{ fontSize: 16 }}
          aria-label="choose-form"
          onChange={handleChange}
        >
          {options.map(option => {
            return (
              <MenuItem sx={{ fontSize: 16 }} key={option.value} value={option.value}>
                {option.text}
              </MenuItem>
            )
          })}
        </Select>
      </FormControl>
    </div>
  )
}

export default FormFilter
