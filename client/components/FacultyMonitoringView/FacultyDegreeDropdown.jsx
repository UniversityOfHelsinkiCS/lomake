import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { setLevel } from '../../redux/filterReducer'
import FormLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import Select from '@mui/material/Select'

const FacultyDegreeDropdown = () => {
  const { t } = useTranslation()
  const level = useSelector(({ filters }) => filters.level)
  const dispatch = useDispatch()

  const handleChange = event => {
    dispatch(setLevel(event.target.value))
  }
  const levelText = level === 'doctoral' ? 'doctoral' : 'bachelorMasterToggle'

  return (
    <FormControl variant="standard" sx={{ m: 1, minWidth: 200 }}>
      <FormLabel sx={{ fontSize: 16 }}>{t(`${levelText}`)}</FormLabel>
      <Select sx={{ fontSize: 16 }} data-cy="degreeDropdown" value={level} onChange={handleChange}>
        <MenuItem sx={{ fontSize: 16 }} value="bachelorMasterToggle" data-cy="bachelorOptionText">
          {t('bachelorMasterToggle')}
        </MenuItem>
        <MenuItem sx={{ fontSize: 16 }} value="doctoral" data-cy="doctoralOptionText">
          {t('doctoral')}
        </MenuItem>
      </Select>
    </FormControl>
  )
}

export default FacultyDegreeDropdown
