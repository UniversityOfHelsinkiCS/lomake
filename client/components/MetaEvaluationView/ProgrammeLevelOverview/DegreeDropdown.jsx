import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import Select from '@mui/material/Select'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { setLevel } from '../../../redux/filterReducer'

const DegreeDropdown = ({ marginTop }) => {
  const { t } = useTranslation()
  const level = useSelector(({ filters }) => filters.level)
  const dispatch = useDispatch()

  const handleChange = event => {
    dispatch(setLevel(event.target.value))
  }
  return (
    <div>
      <FormControl variant="standard" sx={{ marginTop: marginTop ?? 4, marginLeft: 2 }}>
        <Select
          data-cy="degreeDropdown"
          aria-label="degree-drop-down"
          id="degree-drop-down"
          value={level}
          onChange={handleChange}
        >
          <MenuItem value="allProgrammes" data-cy="bachelorOptionText">
            {t('bachelorMasterToggle')}
          </MenuItem>
          <MenuItem value="doctoral" data-cy="doctoralOptionText">
            {t('doctoral')}
          </MenuItem>
          <MenuItem value="master" data-cy="masterOptionText">
            {t('master')}
          </MenuItem>
          <MenuItem value="bachelor" data-cy="bachelorOptionText">
            {t('bachelor')}
          </MenuItem>
        </Select>
      </FormControl>
    </div>
  )
}

export default DegreeDropdown
