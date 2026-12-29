// oxlint-disable react-hooks/exhaustive-deps
import { useState, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useSelector, useDispatch } from 'react-redux'
import ReactMarkdown from 'react-markdown'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import Typography from '@mui/material/Typography'
import CircleIcon from '@mui/icons-material/Circle'
import FormControl from '@mui/material/FormControl'
import FormLabel from '@mui/material/FormLabel'
import FormControlLabel from '@mui/material/FormControlLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import Switch from '@mui/material/Switch'
import { useVisibleOverviewProgrammes } from '../../../util/overview'
import useDebounce from '../../../util/useDebounce'
import CustomModal from '../../Generic/CustomModal'
import NoPermissions from '../../Generic/NoPermissions'
import { filterFromUrl } from '../../../util/common'
import { YearSelector } from '../../Generic/YearSelector'
import { getFacultyReformAnswers, getUniversityReformAnswers } from '../../../redux/reformAnswerReducer'
import ColorTable from '../../OverviewPage/ColorTable'
import StatsContent from '../../OverviewPage/StatsContent'
import ProgramControlsContent from '../../OverviewPage/ProgramControlsContent'
import { degreeReformIndividualQuestions as questionData } from '../../../questionData'
import { TextQuestionGroup } from '../../ReformAnswers'

const TextualAnswers = ({ reformAnswers }) => {
  const { data } = reformAnswers

  if (!data) {
    return <div></div>
  }

  return (
    <div>
      {questionData.slice(1).map(group => (
        <TextQuestionGroup answers={data} key={group.id} questionGroup={group} />
      ))}
    </div>
  )
}

const getFacultyFromUrl = () => {
  const url = window.location.href
  const facStart = url.indexOf('faculty=')
  if (facStart === -1) {
    return undefined
  }
  let faculty = url.substring(facStart + 8)

  const facEnd = faculty.indexOf('&')
  if (facEnd !== -1) {
    faculty = faculty.substring(0, facEnd)
  }

  return faculty
}
const DegreeReformOverview = () => {
  const { t } = useTranslation()
  const [filter, setFilter] = useState('')
  const [modalData, setModalData] = useState(null)
  const [programControlsToShow, setProgramControlsToShow] = useState(null)
  const [statsToShow, setStatsToShow] = useState(null)
  const [showAllProgrammes, setShowAllProgrammes] = useState(false)
  const [faculty, setFaculty] = useState(null)
  const [textualVisible, setTextualVisible] = useState(false)
  const [dropdownFilter, setDropdownFilter] = useState([])
  const [facultiesSelected, setFacultiesSelected] = useState([])
  const dispatch = useDispatch()

  const debouncedFilter = useDebounce(filter, 200)
  const currentUser = useSelector(({ currentUser }) => currentUser)
  const faculties = useSelector(({ faculties }) => faculties)
  const lang = useSelector(state => state.language)
  const programmes = useSelector(({ studyProgrammes }) => studyProgrammes.data)
  const reformAnswers = useSelector(state => state.reformAnswers)

  useEffect(() => {
    const filterQuery = filterFromUrl()
    if (filterQuery) {
      setFilter(filterQuery)
    }
  }, [])

  useEffect(() => {
    const facultyFromUrl = getFacultyFromUrl()
    setFaculty(facultyFromUrl)
  }, [])

  useEffect(() => {
    if (faculty) {
      if (faculty === 'UNI') {
        const selectedFaculties = dropdownFilter.length < 1 ? 'UNI' : dropdownFilter
        dispatch(getUniversityReformAnswers(selectedFaculties))
      } else {
        dispatch(getFacultyReformAnswers(faculty))
      }
    }
  }, [faculty, dropdownFilter])

  useEffect(() => {
    document.title = `${t('degree-reform')}`
  }, [lang])

  const formType = 'degree-reform'

  const handleFilterChange = event => {
    setFilter(event.target.value)
  }

  const handleShowProgrammes = () => {
    setShowAllProgrammes(!showAllProgrammes)
  }

  const handleDropDownFilter = event => {
    event.stopPropagation()
    setDropdownFilter(event.target.value)
    setFacultiesSelected(faculties.data.filter(f => event.target.value.includes(f.code)))
  }

  const usersProgrammes = useVisibleOverviewProgrammes({
    currentUser,
    programmes,
    showAllProgrammes,
    faculty,
    dropdownFilter,
  })

  const filteredProgrammes = useMemo(() => {
    return usersProgrammes.filter(prog => {
      const name = prog.name[lang]
      const code = prog.key
      return (
        name.toLowerCase().includes(debouncedFilter.toLowerCase()) ||
        code.toLowerCase().includes(debouncedFilter.toLowerCase())
      )
    })
  }, [usersProgrammes, lang, debouncedFilter])

  let facultyProgrammes = null
  let nameOf = null

  if (faculty) {
    if (faculty === 'UNI') {
      if (dropdownFilter.length > 0) {
        facultyProgrammes = programmes.filter(p => dropdownFilter.includes(p.primaryFaculty.code))
      } else {
        facultyProgrammes = programmes
      }

      nameOf = () => t('generic:level:university')
    } else {
      const facultyObject = faculties.data.find(f => f.code === faculty)
      let facultyProgrammeCodes = facultyObject.ownedProgrammes.map(p => p.key)

      if (showAllProgrammes) {
        facultyProgrammeCodes = facultyProgrammeCodes.concat(facultyObject.companionStudyprogrammes.map(p => p.key))
      }

      facultyProgrammes = programmes.filter(p => facultyProgrammeCodes.includes(p.key))
      nameOf = faculty => faculties.data.find(f => f.code === faculty).name[lang]
    }
  }
  return (
    <>
      {faculty && <h2 style={{ marginTop: 5 }}>{nameOf(faculty)}</h2>}
      {modalData && (
        <CustomModal borderColor={modalData.color} closeModal={() => setModalData(null)} title={modalData.header}>
          <>
            <div style={{ paddingBottom: '1em' }}>{modalData.programme}</div>
            <div style={{ fontSize: '1.2em' }}>
              <ReactMarkdown>{modalData.content}</ReactMarkdown>
            </div>
          </>
        </CustomModal>
      )}
      {programControlsToShow && (
        <CustomModal
          closeModal={() => setProgramControlsToShow(null)}
          title={`${t('overview:accessRights')} - ${programControlsToShow.name[lang] || programControlsToShow.name.en}`}
        >
          <ProgramControlsContent programKey={programControlsToShow.key} />
        </CustomModal>
      )}

      {statsToShow && (
        <CustomModal closeModal={() => setStatsToShow(null)} title={statsToShow.title}>
          <StatsContent statsToShow={statsToShow} />
        </CustomModal>
      )}

      {usersProgrammes.length > 0 ? (
        <>
          <Container maxWidth={'xl'} sx={{ flexDirection: 'row', display: 'flex' }}>
            <Box>
              <h2>{t('degree-reform').toUpperCase()}</h2>
            </Box>
            <Box>
              <YearSelector size="extra-small" />
            </Box>
            {dropdownFilter.length > 0 && (
              <Typography variant="h6" sx={{ marginTop: 3, marginLeft: 2 }}>
                {t('generic:chosenFaculties')}
              </Typography>
            )}
            {faculty === 'UNI' && faculties.data.length > 0 && (
              <>
                <Box sx={{ marginLeft: 1, marginRight: 2 }}>
                  <List>
                    {dropdownFilter.length > 0 &&
                      facultiesSelected.map(f => (
                        <ListItem key={f.code}>
                          <CircleIcon color="primary" fontSize="small" />
                          <Typography variant="regularSmall"> {f.name[lang]}</Typography>
                        </ListItem>
                      ))}
                  </List>
                </Box>
                <FormControl data-cy="comparison-question-list" sx={{ m: 1, width: 300 }}>
                  <FormLabel fontSize={16} aria-label="questions-list-container">
                    {t('overview:chooseFaculty')}
                  </FormLabel>
                  <Select
                    data-cy="faculties-list"
                    multiple
                    value={dropdownFilter}
                    sx={{ fontSize: 16 }}
                    onChange={event => handleDropDownFilter(event)}
                  >
                    {faculties.data.map(f => {
                      return (
                        <MenuItem width={300} flex key={f.code} value={f.code}>
                          <Typography variant="regularSmall" width={400}>
                            {f.name[lang]}
                          </Typography>
                        </MenuItem>
                      )
                    })}
                  </Select>
                </FormControl>
              </>
            )}
          </Container>
          <div>
            <ColorTable
              dropdownFilter={facultiesSelected}
              facultyProgrammes={facultyProgrammes}
              facultyView={faculty}
              filterValue={filter}
              filteredProgrammes={filteredProgrammes}
              form={2}
              formType={formType}
              handleFilterChange={handleFilterChange}
              handleShowProgrammes={handleShowProgrammes}
              individualAnswers={reformAnswers?.data}
              isBeingFiltered={debouncedFilter !== ''}
              setModalData={setModalData}
              setProgramControlsToShow={setProgramControlsToShow}
              setStatsToShow={setStatsToShow}
              showAllProgrammes={showAllProgrammes}
            />
          </div>
          {faculty && (
            <div style={{ marginTop: 50 }}>
              <h3>{t('generic:individualTxt')}</h3>
              <FormControl>
                <FormControlLabel
                  label={t('formView:showAnswers')}
                  onChange={() => setTextualVisible(!textualVisible)}
                  control={<Switch checked={textualVisible} />}
                  sx={{ marginRight: 'auto', marginBottom: '2em' }}
                />
              </FormControl>
            </div>
          )}
          {textualVisible && <TextualAnswers reformAnswers={reformAnswers} />}
        </>
      ) : (
        <NoPermissions requestedForm={t('degree-reform')} t={t} />
      )}
    </>
  )
}

export default DegreeReformOverview
