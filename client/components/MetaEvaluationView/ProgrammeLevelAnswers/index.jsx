/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import SearchIcon from '@mui/icons-material/Search'
import Input from '@mui/material/Input'
import InputAdornment from '@mui/material/InputAdornment'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import Select from '@mui/material/Select'
import { getAllTempAnswersAction } from '../../../redux/tempAnswersReducer'
import {
  modifiedQuestions,
  answersByQuestions,
  filterFromUrl,
  filterUserProgrammes,
  getLabel,
} from '../../../util/common'
import { setQuestions } from '../../../redux/filterReducer'
import WrittenAnswers from '../../ReportPage/WrittenAnswers'
import { formKeys } from '../../../../config/data'
import useDebounce from '../../../util/useDebounce'
import FacultyDropdown from '../ProgrammeLevelOverview/FacultyDropdown'
import DegreeDropdown from '../ProgrammeLevelOverview/DegreeDropdown'
import { CircularProgress } from '@mui/material'

const doctoralBasedFilter = (doctoral, items, attribute) => {
  return doctoral
    ? items.filter(item => item[attribute].includes('T'))
    : items.filter(item => !item[attribute].includes('T'))
}

const ProgrammeLevelAnswers = () => {
  const lang = useSelector(state => state.language)
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const answers = useSelector(state => state.tempAnswers)
  const year = useSelector(state => state.year)
  const form = formKeys.META_EVALUATION
  const usersProgrammes = useSelector(state => state.studyProgrammes.usersProgrammes)
  const { isDoctoral, level: selectedLevel } = useSelector(({ filters }) => ({
    isDoctoral: filters.isDoctoral,
    level: filters.level,
  }))
  const [showing, setShowing] = useState(-1)
  const questionsList = modifiedQuestions(lang, form)
  const faculties = useSelector(state => state.faculties)
  const [answerFilter, setAnswerFilter] = useState('both')
  const filteredQuestions = doctoralBasedFilter(isDoctoral, questionsList, 'id')
  const [filter, setFilter] = useState('')
  const debouncedFilter = useDebounce(filter, 200)
  const baseUrl = `/meta-evaluation/answers`
  const questionLabels = filteredQuestions.map(q => getLabel(q))

  const filterState = useMemo(() => {
    return a => {
      if (selectedLevel === 'bachelor') return a.level === 'bachelor'
      if (selectedLevel === 'master') return a.level === 'master'
      if (selectedLevel === 'doctoral') return a.level === 'doctoral'
      return a.level !== 'doctoral'
    }
  }, [selectedLevel])

  useEffect(() => {
    document.title = `${t('metaEvaluationAnswers')}`
    const filterQuery = filterFromUrl()
    if (filterQuery) setFilter(filterQuery)
    dispatch(setQuestions({ selected: questionLabels, open: [] }))
    dispatch(getAllTempAnswersAction())
  }, [lang, t, dispatch, isDoctoral])

  if (!answers.data || !usersProgrammes || usersProgrammes.length === 0) return <CircularProgress />

  const filteredProgrammes = filterUserProgrammes(usersProgrammes.filter(filterState), lang, debouncedFilter)

  const answersList =
    answers.data &&
    answersByQuestions({
      chosenProgrammes: filteredProgrammes,
      selectedAnswers: answers.data,
      questionsList,
      usersProgrammes,
      lang,
      t,
      form,
    })

  const filterOptions = [
    { key: 'both', text: t('showBoth'), value: 'both' },
    { key: 'answers', text: t('showOnlyAnswers'), value: 'answers' },
    { key: 'comments', text: t('showOnlyComments'), value: 'comments' },
  ]

  const filterAnswers = answers => {
    return answers.map(answer => ({
      ...answer,
      answer: answerFilter === 'comments' ? undefined : answer.answer,
      comment: answerFilter === 'answers' ? undefined : answer.comment,
    }))
  }

  const handleDropdownFilterChange = value => {
    window.history.pushState({}, '', `${baseUrl}?filter=${value}`)
    setFilter(value)
  }

  const handleFilterChange = e => {
    window.history.pushState({}, '', `${baseUrl}?filter=${e.target.value}`)
    setFilter(e.target.value)
  }

  const filteredAnswersList = new Map(Array.from(answersList).map(([key, value]) => [key, filterAnswers(value)]))

  return (
    <div style={{ width: '80%' }}>
      <Container maxWidth={'xl'} sx={{ flexDirection: 'row', display: 'flex' }}>
        <Button as={Link} to={filter ? `/meta-evaluation?filter=${filter}` : '/meta-evaluation'} sx={{ marginTop: 2 }}>
          <ArrowBackIcon />
        </Button>
        <Typography marginTop={3} variant="h3">
          {t('metaEvaluationAnswers').toUpperCase()}
        </Typography>
        <DegreeDropdown marginTop={2.7} />
        <FacultyDropdown
          debouncedFilter={debouncedFilter}
          faculties={faculties}
          handleFilterChange={handleDropdownFilterChange}
          lang={lang}
          programmes={usersProgrammes}
          t={t}
        />
        <FormControl sx={{ marginTop: 2.7, marginLeft: 2, marginRight: 2 }}>
          <Select
            data-cy="content-type-dropdown"
            variant="standard"
            value={answerFilter}
            onChange={event => setAnswerFilter(event.target.value)}
          >
            {filterOptions.map(option => {
              return (
                <MenuItem value={option.value} key={option.key}>
                  {option.text}
                </MenuItem>
              )
            })}
          </Select>
        </FormControl>
        <Input
          sx={{ marginBottom: 0.8, marginTop: 2.2 }}
          data-cy="overviewpage-filter"
          onChange={handleFilterChange}
          placeholder={t('programmeFilter')}
          size="small"
          startAdornment={
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          }
          value={filter}
        />
      </Container>
      <WrittenAnswers
        allAnswers={filteredAnswersList}
        chosenProgrammes={filteredProgrammes}
        form={form}
        metaEvaluation
        questionsList={filteredQuestions}
        setShowing={setShowing}
        showing={showing}
        usersProgrammes={filteredProgrammes}
        year={year}
      />
    </div>
  )
}

export default ProgrammeLevelAnswers
