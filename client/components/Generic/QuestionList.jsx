/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import Select from '@mui/material/Select'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Button from '@mui/material/Button'
import OutlinedInput from '@mui/material/OutlinedInput'
import CloseIcon from '@mui/icons-material/Close'
import { useTranslation } from 'react-i18next'
import { getLabel } from '../../util/common'
import { setQuestions } from '../../redux/filterReducer'
import './Generic.scss'

const QuestionList = ({ label, questionsList, onlyColoredQuestions }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const lang = useSelector(state => state.language)

  const questions = useSelector(({ filters }) => filters.questions)

  const questionLabels = questionsList.map(q => getLabel(q))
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
  useEffect(() => {
    dispatch(setQuestions({ selected: questionLabels, open: [] }))
  }, [lang])

  const addToList = event => {
    dispatch(setQuestions({ selected: event.target.value, open: [] }))
  }
  const handleDelete = (e, value) => {
    dispatch(setQuestions({ selected: questions.selected.filter(option => option !== value), open: [] }))
  }

  const options = questionsList.map(q => {
    if (onlyColoredQuestions && !q.noColor) {
      return Object({ key: q.index, text: q.label, value: getLabel(q) })
    }
    if (!onlyColoredQuestions) {
      if (q.type === 'ENTITY' || q.type === 'MEASUREMENTS' || q.type === 'CHOOSE-RADIO') {
        return Object({ key: q.labelIndex, text: `${q.labelIndex}. ${q.label}`, value: getLabel(q) })
      }
      return Object({ key: `${q.labelIndex}. ${q.id}`, text: `${q.labelIndex}. ${q.label}`, value: getLabel(q) })
    }
    return undefined
  })

  return (
    <div width={500}>
      <FormControl data-cy="comparison-question-list" sx={{ m: 1, width: 500 }}>
        <InputLabel aria-label="questions-list-container">{label}</InputLabel>
        <Select
          width={500}
          data-cy="questions-list"
          multiple
          fluid
          value={questions.selected}
          sx={{ fontSize: 16 }}
          onChange={addToList}
          input={<OutlinedInput id="select-multiple" label="selected-chips" />}
          renderValue={selected => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {selected.map(value => (
                <Chip
                  key={value}
                  label={value}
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
              <Typography variant="regularSmall" width={400}>
                {option.value}
              </Typography>
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <Button
        variant="outlined"
        className="questions-list-button"
        data-cy="questions-list-select-all"
        onClick={() => dispatch(setQuestions({ selected: questionLabels, open: [] }))}
      >
        {t('selectAll')}
      </Button>
      <Button
        variant="outlined"
        color="disabled"
        className="comparison-questions-list-button"
        onClick={() => dispatch(setQuestions({ selected: [], open: [] }))}
      >
        {t('clearSelection')}
      </Button>
    </div>
  )
}

export default QuestionList
