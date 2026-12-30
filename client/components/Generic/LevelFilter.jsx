import { useSelector, useDispatch } from 'react-redux'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormControl from '@mui/material/FormControl'
import FormLabel from '@mui/material/Typography'
import Typography from '@mui/material/FormLabel'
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
      <FormLabel component="legend" id="comparison-label">
        {
          <Typography variant="regularSmall">
            {comparison ? t('generic:compareLevel') : t('generic:levelFilter')}
          </Typography>
        }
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
          label={<Typography variant="regularSmall">{t('allProgrammes')}</Typography>}
        />
        <FormControlLabel
          data-cy="bachelor-filter"
          value="bachelor"
          control={<Radio disabled={!levels.bachelor} />}
          label={<Typography variant="regularSmall">{t('bachelor')}</Typography>}
        />
        <FormControlLabel
          data-cy="master-filter"
          value="master"
          control={<Radio disabled={!levels.master} />}
          label={<Typography variant="regularSmall">{t('master')}</Typography>}
        />
        <FormControlLabel
          data-cy="doctoral-filter"
          value="doctoral"
          control={<Radio disabled={!levels.doctoral} />}
          label={<Typography variant="regularSmall">{t('doctoral')}</Typography>}
        />
        <FormControlLabel
          value="international"
          control={<Radio disabled={!levels.international} />}
          label={<Typography variant="regularSmall">{t('international')}</Typography>}
        />
      </RadioGroup>
    </FormControl>
  )
}

export default LevelFilter
