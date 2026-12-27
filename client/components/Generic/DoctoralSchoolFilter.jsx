import { useSelector, useDispatch } from 'react-redux'
import Select from '@mui/material/Select'
import InputLabel from '@mui/material/InputLabel'
import FormControl from '@mui/material/FormControl'
import MenuItem from '@mui/material/MenuItem'
import { useTranslation } from 'react-i18next'

import { clearLevelSpecificFilters, setDoctoralSchool } from '../../redux/filterReducer'
import './Generic.scss'

const DoctoralSchoolFilter = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const doctoralSchool = useSelector(({ filters }) => filters.doctoralSchool)

  const handleChange = event => {
    dispatch(clearLevelSpecificFilters())
    dispatch(setDoctoralSchool(event.target.value))
  }

  const options = [
    {
      key: 'allSchools',
      text: t('generic:allDoctoralSchools'),
      value: 'allSchools',
    },
    {
      key: 'social',
      text: t('generic:socialSchool'),
      value: 'social',
    },
    {
      key: 'sciences',
      text: t('generic:sciencesSchool'),
      value: 'sciences',
    },
    {
      key: 'health',
      text: t('generic:healthSchool'),
      value: 'health',
    },
    {
      key: 'environmental',
      text: t('generic:environmentalSchool'),
      value: 'environmental',
    },
  ]

  return (
    <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
      <InputLabel id="select-doctoral-schools">{t('generic:doctoralSchoolFilter')}</InputLabel>
      <Select
        labelId="select colors"
        data-cy="doctoral-school-filter"
        value={doctoralSchool}
        label="colors"
        onChange={handleChange}
      >
        {options.map(option => {
          return (
            <MenuItem key={option.key} value={option.value}>
              {option.text}
            </MenuItem>
          )
        })}
      </Select>
    </FormControl>
  )
}

export default DoctoralSchoolFilter
