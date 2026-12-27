/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormControl from '@mui/material/FormControl'
import FormLabel from '@mui/material/FormLabel'
import Divider from '@mui/material/Divider'
import CircularProgress from '@mui/material/CircularProgress'
import { getReformAnswers } from '../../redux/reformAnswerReducer'
import { degreeReformIndividualQuestions as questionData } from '../../questionData'
import RadioQuestion from './RadioQuestion'
import BackroundUnitQuestion from './FacultyQuestion'
import TextQuestion from './TextQuestion'
import AnswerFilter from './AnswerFilter'

const RadioQuestionGroup = ({ questionGroup, answers }) => {
  const lang = useSelector(state => state.language)
  const relevantParts = questionGroup.parts.filter(q => q.type === 'CHOOSE-RADIO')

  const primaryRoleQuestion = questionGroup.parts.find(q => q.id === 'primary_role')
  const backroundUnitQuestion = questionGroup.parts.find(q => q.id === 'background_unit')

  return (
    <div style={{ margin: 30, marginBottom: 10 }}>
      <h3 style={{ marginBotton: 10 }}>{questionGroup.title[lang]}</h3>
      {relevantParts.map(part => (
        <RadioQuestion answers={answers} key={part.id} question={part} />
      ))}
      {primaryRoleQuestion ? <RadioQuestion answers={answers} question={primaryRoleQuestion} /> : null}
      {backroundUnitQuestion ? <BackroundUnitQuestion answers={answers} question={backroundUnitQuestion} /> : null}
      <div style={{ marginTop: 10 }} />
      <Divider />
    </div>
  )
}

export const TextQuestionGroup = ({ questionGroup, answers }) => {
  const lang = useSelector(state => state.language)
  const relevantParts = questionGroup.parts.filter(q => q.type === 'TEXTAREA')

  return (
    <div style={{ margin: 30, marginBottom: 10 }}>
      <h3 style={{ marginBotton: 10 }}>{questionGroup.title[lang]}</h3>
      {relevantParts.map(part => (
        <TextQuestion answers={answers} key={part.id} question={part} />
      ))}
      <div style={{ marginTop: 10 }} />
      <Divider />
    </div>
  )
}

const Reform = () => {
  const [form, setForm] = useState('number')
  const [filters, setFilters] = useState([])
  const dispatch = useDispatch()
  const answers = useSelector(state => state.reformAnswers)

  useEffect(() => {
    dispatch(getReformAnswers())
  }, [])

  if (!answers.data || answers.pending || answers.error) {
    return (
      <div>
        <h1>Reform answers</h1>
        <CircularProgress />
      </div>
    )
  }

  const filterList = a => {
    const stripPossibleUserInput = v => {
      if (!v) return v
      const splitPoint = v.indexOf('_-_')
      return splitPoint === -1 ? v : v.slice(0, splitPoint)
    }

    if (filters.length === 0) {
      return true
    }

    for (const filter of filters) {
      const key = Object.keys(filter)[0]
      const value = filter[key]
      if (stripPossibleUserInput(a.data[key]) !== value) return false
    }
    return true
  }

  const answerData = answers.data.filter(filterList)
  const handleChange = event => {
    setForm(event.target.value)
  }

  return (
    <div>
      <h1>Reform answers</h1>

      <strong>Number of opened forms {answers.data.length}</strong>

      <AnswerFilter filters={filters} setFilters={setFilters} />

      <div style={{ marginTop: 30 }}>
        <FormControl component="fieldset">
          <FormLabel component="legend" id="reform"></FormLabel>
          <RadioGroup
            aria-labelledby={`reform-level-group`}
            name="reform-buttons-group"
            value={form}
            onChange={handleChange}
          >
            <FormControlLabel value="number" control={<Radio />} label="Numerical answers" />
            <FormControlLabel value="textual" control={<Radio />} label="Text answers" />
          </RadioGroup>
        </FormControl>
      </div>

      {form === 'textual' ? (
        <>
          {questionData.slice(1).map(group => (
            <TextQuestionGroup answers={answerData} key={group.id} questionGroup={group} />
          ))}
        </>
      ) : (
        <>
          {questionData.map(group => (
            <RadioQuestionGroup answers={answerData} key={group.id} questionGroup={group} />
          ))}
        </>
      )}
    </div>
  )
}

export default Reform
