import { useSelector, useDispatch } from 'react-redux'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import Select from '@mui/material/Select'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import OutlinedInput from '@mui/material/OutlinedInput'
import CloseIcon from '@mui/icons-material/Close'
import { useTranslation } from 'react-i18next'
import { clearLevelSpecificFilters, setFaculty } from '../../redux/filterReducer'
import './Generic.scss'

const FacultyFilter = ({ label }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const lang = useSelector(state => state.language)
  const faculties = useSelector(state => state.faculties.data)
  const selectedFaculties = useSelector(({ filters }) => filters.faculty)

  const handleChange = event => {
    const value = event.target.value
    dispatch(clearLevelSpecificFilters())
    if (value.length < 1) {
      if (selectedFaculties[0] === 'allFaculties') {
        return
      }
      dispatch(setFaculty(['allFaculties']))
      return
    }
    const tempNewValue = value

    if (value[0] === 'allFaculties' && selectedFaculties.length > 0) {
      tempNewValue.shift()
    }
    if (tempNewValue.includes('allFaculties')) {
      dispatch(setFaculty(['allFaculties']))
      return
    }
    dispatch(setFaculty(tempNewValue))
  }

  const handleDelete = (_e, value) => {
    dispatch(setFaculty(selectedFaculties.filter(option => option !== value)))
  }

  const ITEM_HEIGHT = 48
  const ITEM_PADDING_TOP = 8
  const MenuProps = {
    slotProps: {
      paper: {
        style: {
          maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
          width: 250,
        },
      },
    },
  }
  const getOptions = () => {
    const facultiesWithAll = [{ key: 'allFaculties', value: 'allFaculties', text: t('generic:allFaculties') }]
    return facultiesWithAll.concat(
      faculties
        .filter(f => f.code !== 'HTEST' && f.code !== 'UNI')
        .map(f => ({
          key: f.code,
          value: f.code,
          text: f.name[lang],
        }))
    )
  }
  const options = faculties ? getOptions() : []
  return (
    <div>
      <FormControl variant="standard" data-cy="faculty-question-list" sx={{ m: 1, minWidth: 300 }}>
        <InputLabel aria-label="faculty-list-container" width={200}>
          {label}
        </InputLabel>
        <Select
          width={500}
          data-cy="faculty-filter"
          multiple
          value={selectedFaculties}
          sx={{ fontSize: 16 }}
          onChange={handleChange}
          input={<OutlinedInput id="select-multiple" label="selected-chips" />}
          renderValue={selected => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {selected.map(value => (
                <Chip
                  key={value}
                  label={options.find(o => o.value === value).text}
                  clickable
                  deleteIcon={<CloseIcon onMouseDown={event => event.stopPropagation()} />}
                  onDelete={e => handleDelete(e, value)}
                />
              ))}
            </Box>
          )}
          MenuProps={MenuProps}
        >
          {options.map(option => (
            <MenuItem width={500} flex key={option.key} value={option.value}>
              <Typography variant="light" data-cy={`faculty-filter_${option.value}`} width={400}>
                {option.text}
              </Typography>
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  )
}

export default FacultyFilter
