// oxlint-disable react-hooks/exhaustive-deps
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import { useTranslation } from 'react-i18next'
import { ArrowBack } from '@mui/icons-material'

import { getAllTempAnswersAction } from '../../redux/tempAnswersReducer'
import NoPermissions from '../Generic/NoPermissions'
import { formKeys } from '../../../config/data'
import { setForm } from '../../redux/filterReducer'

import { answersByYear, filteredProgrammes, modifiedQuestions, answersByQuestions } from '../../util/common'
import useDebounce from '../../util/useDebounce'
import { YearSelector } from '../Generic/YearSelector'
import ProgrammeList from '../Generic/ProgrammeList'
import FormFilter from '../Generic/FormFilter'
import QuestionList from '../Generic/QuestionList'
import { getAnswersActionAll } from '../../redux/oldAnswersReducer'
import FilterTray from './FilterTray'
import ColorAnswers from './ColorAnswers'
import WrittenAnswers from './WrittenAnswers'
import './ReportPage.scss'

const ReportPage = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [filter, setFilter] = useState('')
  const [picked, setPicked] = useState([])
  const [showing, setShowing] = useState(-1)
  const [activeTab, setActiveTab] = useState(0)
  const debouncedFilter = useDebounce(filter, 200)
  const lang = useSelector(state => state.language)
  const answers = useSelector(state => state.tempAnswers)
  const oldAnswers = useSelector(state => state.oldAnswers)
  const filters = useSelector(state => state.filters)
  const { year } = filters
  const usersProgrammes = useSelector(state => state.studyProgrammes.usersProgrammes)
  const { nextDeadline, draftYear } = useSelector(state => state.deadlines)
  const faculties = useSelector(state => state.faculties.data)
  const selectedAnswers = answersByYear({
    year,
    tempAnswers: answers,
    oldAnswers,
    ...(filters.form === formKeys.FACULTY_MONITORING
      ? {
          // faculty monitoring is designed to be always ongoing but the form may be closed at times, hence this current year fallback
          draftYear: draftYear?.year || new Date().getFullYear(),
          deadline: nextDeadline || new Date(),
        }
      : {
          draftYear: draftYear?.year,
          deadline: nextDeadline,
        }),
    form: filters.form,
  })

  useEffect(() => {
    dispatch(getAllTempAnswersAction())
    dispatch(getAnswersActionAll())
    document.title = `${t('report:reportPage')}`
  }, [lang])

  useEffect(() => {
    const url = window.location.href
    const facStart = url.indexOf('form=')
    if (facStart !== -1) {
      const formNumber = Number(url.substring(facStart + 5))
      dispatch(setForm(formNumber))
    } else {
      dispatch(setForm(1))
    }
  }, [])

  let programmes
  if (filters.form === formKeys.EVALUATION_FACULTIES || filters.form === formKeys.FACULTY_MONITORING) {
    const filterFakeFaculties = faculties.filter(f => f.code !== 'UNI' && f.code !== 'HTEST')
    programmes = filteredProgrammes(lang, filterFakeFaculties, picked, debouncedFilter, filters)
  } else {
    // Handles all filtering
    programmes = filteredProgrammes(lang, usersProgrammes, picked, debouncedFilter, filters)
  }

  let questionsList = modifiedQuestions(lang, filters.form)

  if (filters.form === formKeys.META_EVALUATION || filters.form === formKeys.FACULTY_MONITORING) {
    questionsList = questionsList.filter(q => {
      if (filters.level === 'doctoral') {
        return q.id.startsWith('T')
      }
      if (filters.level !== 'allProgrammes') {
        return !q.id.startsWith('T')
      }
      return true
    })
  }

  const handleTabChange = (e, activeIndex) => setActiveTab(activeIndex)

  if (!usersProgrammes || !selectedAnswers) return <div />
  if (usersProgrammes.length < 1) return <NoPermissions requestedForm={t('report:reportPage')} t={t} />

  return (
    <div style={{ width: '80%', maxWidth: '80%' }}>
      <div className="no-print">
        <Container maxWidth={'xl'} sx={{ display: 'flex', flexDirection: 'row' }}>
          <IconButton onClick={() => void navigate(-1)} size="small" sx={{ marginRight: 2 }}>
            <ArrowBack data-cy="back-button" />
          </IconButton>
          <h1>{t('report:reportPage')}</h1>
          <YearSelector size="small" />
          <FormFilter />
        </Container>
        <FilterTray filter={filter} setFilter={setFilter} />
        <Grid container direction="row" columns={2}>
          <Box width={550}>
            <Typography variant="regularSmall">{t('report:selectQuestions')}</Typography>
            <QuestionList label="" questionsList={questionsList} />
          </Box>
          <Box width={550}>
            <ProgrammeList picked={picked} programmes={programmes} setPicked={setPicked} />
          </Box>
        </Grid>
      </div>
      <Box sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={activeTab} onChange={handleTabChange} aria-label="basic tabs example">
            <Tab label={t('writtenAnswers')} id="report-tab-0" aria-controls="report-tabpanel-0" />
            <Tab label={t('trafficLights')} id="report-tab-1" aria-controls="report-tabpanel-1" />
          </Tabs>
        </Box>
        <div role="tabpanel" hidden={activeTab !== 0} tabIndex={0} id={`report-tab-0`} aria-labelledby={`report-tab-0`}>
          {activeTab === 0 && (
            <WrittenAnswers
              allAnswers={
                programmes.chosen
                  ? answersByQuestions({
                      chosenProgrammes: programmes.chosen,
                      selectedAnswers,
                      questionsList,
                      usersProgrammes,
                      lang,
                      t,
                      form: filters.form,
                    })
                  : []
              }
              chosenProgrammes={programmes.chosen}
              questionsList={questionsList}
              setShowing={setShowing}
              showing={showing}
              usersProgrammes={usersProgrammes}
              year={year}
            />
          )}
        </div>
        <div role="tabpanel" hidden={activeTab !== 1} tabIndex={1} id={`report-tab-1`} aria-labelledby={`report-tab-1`}>
          {activeTab === 1 && (
            <ColorAnswers
              allAnswers={
                programmes.chosen
                  ? answersByQuestions({
                      chosenProgrammes: programmes.chosen,
                      selectedAnswers,
                      questionsList,
                      usersProgrammes,
                      lang,
                      t,
                      form: filters.form,
                    })
                  : []
              }
              chosenProgrammes={programmes.chosen}
              questionsList={questionsList}
              setActiveTab={setActiveTab}
              setShowing={setShowing}
              year={year}
            />
          )}
        </div>
      </Box>
    </div>
  )
}

export default ReportPage
