import { useSelector, useDispatch } from 'react-redux'
import FormGroup from '@mui/material/FormGroup'
import FormControlLabel from '@mui/material/FormControlLabel'
import Switch from '@mui/material/Switch'

import { useTranslation } from 'react-i18next'
import { clearLevelSpecificFilters, setCompanion } from '../../redux/filterReducer'
import './Generic.scss'

const CompanionFilter = () => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const companion = useSelector(({ filters }) => filters.companion)

  const handleChange = () => {
    dispatch(clearLevelSpecificFilters())
    dispatch(setCompanion(!companion))
  }

  return (
    <FormGroup>
      <FormControlLabel
        control={<Switch data-cy="companion-filter" checked={companion} onChange={handleChange} />}
        label={t('generic:companionFilter')}
        name="companion"
      />
    </FormGroup>
  )
}

export default CompanionFilter
