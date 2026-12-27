import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import Select from '@mui/material/Select'

const DegreeLevelDropdown = ({ t, radioFilter, setRadioFilter }) => {
  const handleChange = event => {
    setRadioFilter(event.target.value)
  }
  return (
    <FormControl variant="standard" sx={{ m: 1, minWidth: 200 }}>
      <InputLabel id="degree-level-drop-down">{t('facultyTracking:selectDegree')}</InputLabel>
      <Select
        aria-label="degree-level-drop-down"
        id="degree-level-drop-down"
        value={radioFilter}
        onChange={handleChange}
      >
        <MenuItem value={'bachelor'}>{t('facultyTracking:bachelor')}</MenuItem>
        <MenuItem value={'master'}>{t('facultyTracking:master')}</MenuItem>
        <MenuItem value={'both'}>{t('facultyTracking:both')}</MenuItem>
        <MenuItem value={'all'}>{t('showAll')}</MenuItem>
      </Select>
    </FormControl>
  )
}

export default DegreeLevelDropdown
