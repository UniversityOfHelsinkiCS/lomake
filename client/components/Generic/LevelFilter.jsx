import { useSelector, useDispatch } from 'react-redux'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormControl from '@mui/material/FormControl'
import FormLabel from '@mui/material/FormLabel'
import { useTranslation } from 'react-i18next'
import { setLevel, clearLevelSpecificFilters } from '../../redux/filterReducer'
import './Generic.scss'

const LevelFilter = ({ comparison }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const usersProgrammes = useSelector(({ studyProgrammes }) => studyProgrammes.usersProgrammes)
  const level = useSelector(({ filters }) => filters.level)

  if (!usersProgrammes) return null

  const levels = {
    bachelor: false,
    master: false,
    doctoral: false,
    international: false,
  }
  // Disable levels from the filter that the user has no access to
  usersProgrammes.forEach(p => {
    if (p.level === 'master' && p.international) levels.international = true
    levels[p.level] = true
  })

  const handleChange = event => {
    dispatch(setLevel(event.target.value))
    dispatch(clearLevelSpecificFilters())
  }

  return (
    <FormControl component="fieldset">
      <FormLabel sx={{ fontSize: 16 }} component="legend" id="comparison-label">
        {comparison ? t('generic:compareLevel') : t('generic:levelFilter')}
      </FormLabel>
      <RadioGroup
        aria-labelledby={`comparison-level-group`}
        name="comparison-buttons-group"
        value={level}
        row
        onChange={handleChange}
      >
        <FormControlLabel
          data-cy="allProgrammes-filter"
          value="allProgrammes"
          control={<Radio />}
          label={t('allProgrammes')}
          sx={{ fontSize: 16 }}
        />
        <FormControlLabel
          data-cy="bachelor-filter"
          value="bachelor"
          control={<Radio disabled={!levels.bachelor} />}
          label={t('bachelor')}
          sx={{ fontSize: 16 }}
        />
        <FormControlLabel
          data-cy="master-filter"
          value="master"
          control={<Radio disabled={!levels.master} />}
          label={t('master')}
          sx={{ fontSize: 16 }}
        />
        <FormControlLabel
          data-cy="doctoral-filter"
          value="doctoral"
          control={<Radio disabled={!levels.doctoral} />}
          label={t('doctoral')}
          sx={{ fontSize: 16 }}
        />
        <FormControlLabel
          value="international"
          control={<Radio disabled={!levels.international} />}
          label={t('international')}
          sx={{ fontSize: 16 }}
        />
      </RadioGroup>
    </FormControl>
  )
}

export default LevelFilter
