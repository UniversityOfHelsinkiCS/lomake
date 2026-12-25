import { useState } from 'react'
import { useSelector } from 'react-redux'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import { Tooltip } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { romanize } from '../../util/common'
import QuestionTitle from '../ReportPage/QuestionTitle'

const generateRandomKey = value => `${value}-${Math.random()}`

const ButtonPopup = ({ color, index, yearsIndex, buttons, filterColor }) => {
  const { t } = useTranslation()
  return (
    <Tooltip title={`${`${t('choose')} ${t('colors', { context: color })} ${t('answers')}`}`}>
      <button
        aria-label="Choose color"
        className={`color-button-${buttons[yearsIndex] === index ? 'active' : ''}`}
        key={color}
        name={color}
        onClick={() => filterColor(yearsIndex, color, index)}
        type="button"
      >
        <span className={`answer-circle-big-${color}`} />
      </button>
    </Tooltip>
  )
}

const Question = ({ answers, question, form }) => {
  const { t } = useTranslation()
  const stateLength = new Date().getFullYear() - 2019 + 1
  const [colors, setColors] = useState(Array(stateLength).fill('all'))
  const [buttons, setButtons] = useState(Array(stateLength).fill(0))
  const multipleYears = useSelector(({ filters }) => filters.multipleYears)

  const yearSelection = form === 'evaluation' ? [2019, 2020, 2021, 2022, 2023] : multipleYears

  const filterColor = (yearsIndex, color, colorKey) => {
    const newColors = colors.map((c, index) =>
      index === yearsIndex && colors[yearsIndex] !== color ? color : colors[index]
    )
    const newButtons = buttons.map((b, index) =>
      index === yearsIndex && buttons[yearsIndex] !== colorKey ? colorKey : buttons[index]
    )
    setColors(newColors)
    setButtons(newButtons)
  }

  const buttonColors = ['all', 'green', 'yellow', 'red']

  if (!answers) return null

  const columnNumber = form === 'evaluation' ? answers.length + 1 : answers.length
  return (
    <Container maxWidth={'xl'}>
        <Box width={300}>
          <span>
            <small className="question-title">
              {romanize(question.titleIndex)} - {question.title}
            </small>
          </span>
          <p className="question-label">
            {question.labelIndex}. {question.label.toUpperCase()}
          </p>
        </Box>
        <Grid container direction="row" columns={columnNumber}  sx={{
            justifyContent: 'space-between',
            alignItems: "flex-start"
          }}>
            {answers.map(
              (year, yearsIndex) =>
                yearSelection.includes(year.year) && (
                  <Box className="question-content" maxWidth={300} key={generateRandomKey(year)}>
                    <div className="comparison color-buttons noprint">
                      <label>{year.year}</label>
                      {!form === 'evaluation' &&
                        buttonColors.map((color, index) => (
                          <ButtonPopup
                            buttons={buttons}
                            color={color}
                            filterColor={filterColor}
                            index={index}
                            key={color}
                            yearsIndex={yearsIndex}
                          />
                        ))}
                    </div>
                    {year.answers.length > 0 ? (
                      year.answers.map(programme => {
                        if (colors[yearsIndex] === 'all' || programme.color === colors[yearsIndex]) {
                          return (
                            <div key={generateRandomKey(`${programme}-${year}`)}>
                              <QuestionTitle
                                answerColors={programme.color}
                                id={question.id}
                                programmeName={programme.name}
                              />
                              <ul className="answer-list" data-cy={`compare-question-content-${question.id}`}>
                                {programme.answer?.split('\n').map(row => (
                                  <li className="answer-row" key={generateRandomKey(programme)}>
                                    {row}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )
                        }
                        return null
                      })
                    ) : (
                      <h4>{form === 'evaluation' ? t('empty') : t('noData')}</h4>
                    )}
                  </Box>
                )
            )}
          </Grid>
    </Container>
  )
}

export default Question
