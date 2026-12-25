import { useState } from 'react'
import Select from '@mui/material/Select'
import InputLabel from '@mui/material/InputLabel'
import FormControl from '@mui/material/FormControl'
import MenuItem from '@mui/material/MenuItem'
import Grid from '@mui/material/Grid'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown'
import Chip from '@mui/material/Chip'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import { useTranslation } from 'react-i18next'
import { romanize } from '../../util/common'
import { useSelector } from 'react-redux'
import { formKeys } from '../../../config/data'
import QuestionTitle from './QuestionTitle'

const Question = ({ answers, question, chosenProgrammes, meta }) => {
  const { t } = useTranslation()
  const [chosenColor, setChosenColor] = useState('all')
  const form = useSelector(({ filters }) => filters.form)

  const buttonColors = [
    { key: 'all', text: t('all'), value: 'all' },
    { key: 'green', text: t('green'), value: 'green' },
    { key: 'yellow', text: t('yellow'), value: 'yellow' },
    { key: 'red', text: t('red'), value: 'red' },
  ]

  if (meta) buttonColors.push({ key: 'gray', text: t('gray'), value: 'gray' })

  const commentAppendix = `${t('comment')}:\n\n`

  const handleChange = event => setChosenColor(event.target.value)

  return (
    <Accordion sx={{ marginBottom: 1 }}>
      <AccordionSummary
        data-cy={`report-question-${question.id}`}
        id={question.labelIndex}
        index={question.id}
        expandIcon={<ArrowDropDownIcon />}
        aria-controls={question.labelIndex}
        key={question.id}
      >
        <Grid
          container
          direction="row"
          sx={{
            justifyContent: 'space-between',
          }}
        >
          <Box width={10} />
          <Box maxWidth={1100}>
            <span>
              <small className="question-title">
                {form === formKeys.META_EVALUATION || form === formKeys.FACULTY_MONITORING
                  ? question.title
                  : `${romanize(question.titleIndex)} - ${question.title}`}
              </small>
            </span>
            <p className="question-label">
              {question.labelIndex}. {question.label.toUpperCase()}
            </p>
            <p className="question-description">{question.description}</p>
            <p className="question-extrainfo">{question.extrainfo}</p>
          </Box>
          <Chip
            className="question-answered-label"
            data-cy={`answered-label-${question.id}`}
            label={`${answers.length} / ${chosenProgrammes.length}`}
            size="medium"
          />
        </Grid>
      </AccordionSummary>
      <Divider />
      {answers ? (
        <AccordionDetails className="question-content">
          {chosenProgrammes.length > 1 && <div className="ui divider" />}
          <div className="color-buttons noprint" style={{ paddingBottom: '1em' }}>
            <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
              <InputLabel id="select colors">{t(`colors_${chosenColor}`)}</InputLabel>
              <Select
                labelId="select colors"
                id="select-colors"
                value={chosenColor}
                label="colors"
                onChange={handleChange}
              >
                {buttonColors.map(option => {
                  return (
                    <MenuItem key={option.key} value={option.value}>
                      {option.text}
                    </MenuItem>
                  )
                })}
              </Select>
            </FormControl>
          </div>
          {answers.length > 0 ? (
            answers
              .sort((a, b) => a.name.localeCompare(b.name))
              .map(programme => {
                if (chosenColor === 'all' || programme.color === chosenColor) {
                  return (
                    <div key={`${question.id}-${programme.key}`}>
                      <QuestionTitle answerColors={programme.color} id={programme.id} programmeName={programme.name} />
                      <ul className="answer-list" data-cy={`report-question-content-${question.id}`}>
                        {programme.answer?.split('\n').map((row, index) => (
                          // eslint-disable-next-line react/no-array-index-key
                          <li className="answer-row" key={index}>
                            {row}
                          </li>
                        ))}
                        {programme.comment?.split('\n').map((row, index) => (
                          // eslint-disable-next-line react/no-array-index-key
                          <li className="answer-row" key={index}>
                            {commentAppendix}
                            {row}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )
                }
                return undefined
              })
          ) : (
            <h4>{t('noData')}</h4>
          )}
        </AccordionDetails>
      ) : null}
    </Accordion>
  )
}

export default Question
