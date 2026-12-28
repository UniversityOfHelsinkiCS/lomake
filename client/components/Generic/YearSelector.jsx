/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Select from '@mui/material/Select'
import InputLabel from '@mui/material/InputLabel'
import FormControl from '@mui/material/FormControl'
import MenuItem from '@mui/material/MenuItem'
import { useTranslation } from 'react-i18next'
import { formKeys } from '../../../config/data'

import { setYear } from '../../redux/filterReducer'
import { setViewingOldAnswers } from '../../redux/formReducer'
import './Generic.scss'

export const YearSelector = ({ label }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const previousYearsWithAnswers = useSelector(state => state.oldAnswers.years)
  const currentUser = useSelector(state => state.currentUser.data)
  const year = useSelector(({ filters }) => filters.year)
  const form = useSelector(({ filters }) => filters.form)
  const [yearOptions, setYearOptions] = useState([])

  const handleYearChange = event => {
    dispatch(setViewingOldAnswers(true))
    dispatch(setYear(event.target.value))
  }
  // TODO: Fix this to work so, that filters form actually gives correct form
  // AND based on that correct years are shown
  useEffect(() => {
    if (!previousYearsWithAnswers || !currentUser) return
    let years = [2024, 2023, 2022, 2021, 2020, 2019]
    if (form === formKeys.EVALUATION_PROGRAMMES || form === formKeys.EVALUATION_FACULTIES) {
      years = [2023]
      dispatch(setViewingOldAnswers(true))
      dispatch(setYear(2023))
    }

    const options = years.map(y => {
      return {
        key: y,
        value: y,
        text: y,
      }
    })
    setYearOptions(options)
  }, [previousYearsWithAnswers, currentUser, form])

  if (!currentUser) return null
  if (yearOptions.length === 0) return <div />

  return (
    <div>
      <FormControl variant="standard" sx={{ marginTop: 1, minWidth: 120, marginLeft: 2 }}>
        <InputLabel>{label}</InputLabel>
        <Select
          disabled={!year || !previousYearsWithAnswers || yearOptions.length <= 1}
          name="year"
          onChange={handleYearChange}
          placeholder={t('generic:year')}
          value={year}
          sx={{ fontSize: 16 }}
          data-cy="yearSelector"
        >
          {yearOptions.map(option => {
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
