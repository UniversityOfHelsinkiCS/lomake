/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable camelcase */
import React, { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CircularProgress from '@mui/material/CircularProgress'
import TextField from '@mui/material/TextField'
import FormGroup from '@mui/material/FormGroup'
import FormControlLabel from '@mui/material/FormControlLabel'
import Switch from '@mui/material/Switch'
import { useTranslation } from 'react-i18next'
import ManageSearchIcon from '@mui/icons-material/ManageSearch'
import { isAdmin } from '../../../config/common'
import { answersByYear, sortedItems, reversedPointsInDegreeReform } from '../../util/common'
import { getProgrammeOwners } from '../../redux/studyProgrammesReducer'
import { getAllTempAnswersAction } from '../../redux/tempAnswersReducer'
import { getAnswersActionAll } from '../../redux/oldAnswersReducer'
import TableHeader from './TableHeader'
import TableRow from './TableRow'
import SummaryRow from './SummaryRow'
import './OverviewPage.scss'
import {
  yearlyQuestions as questions,
  evaluationQuestions,
  degreeReformIndividualQuestions,
  metareviewQuestions,
} from '../../questionData'

const answerValues = ['first', 'second', 'third', 'fourth', 'fifth']
const answerValuesReversed = ['fifth', 'fourth', 'third', 'second', 'first']

const getSortedProgrammes = (sortedProgrammes, selectedAnswers, form) => {
  return sortedProgrammes.reduce((statObject, { key }) => {
    const programme = selectedAnswers.find(a => a.programme === key && a.form === form)
    const answers = programme?.data ?? {}
    Object.keys(answers).forEach(answerKey => {
      if (answerKey.includes('_light')) {
        const color = answers[answerKey] // "red", "yellow", "green" or ""
        const baseKey = answerKey.replace('_light', '')
        statObject[baseKey] ??= {}

        statObject[baseKey][color] = statObject[baseKey][color] ? statObject[baseKey][color] + 1 : 1
      } else if (!answerKey.includes('_text')) {
        const baseKey = answerKey
        statObject[baseKey] ??= {}
        let answerNumber = answers[baseKey]

        if (reversedPointsInDegreeReform.includes(answerKey)) {
          if (answerNumber === 'idk') {
            answerNumber = 'idk'
          } else {
            const indexOfAnswerNumber = answerValues.indexOf(answerNumber)
            answerNumber = answerValuesReversed[indexOfAnswerNumber]
          }
        }

        statObject[baseKey][answerNumber] = statObject[baseKey][answerNumber]
          ? statObject[baseKey][answerNumber] + 1
          : 1
      }
    })
    return statObject
  }, {})
}

const getIndividualAnswers = selectedAnswers => {
  return selectedAnswers.reduce((statObject, { data }) => {
    Object.keys(data).forEach(answerKey => {
      if (answerKey.includes('_light')) {
        const color = data[answerKey] // "red", "yellow", "green" or ""
        const baseKey = answerKey.replace('_light', '')
        statObject[baseKey] ??= {}

        statObject[baseKey][color] = statObject[baseKey][color] ? statObject[baseKey][color] + 1 : 1
      } else if (!answerKey.includes('_text')) {
        const baseKey = answerKey
        statObject[baseKey] ??= {}
        let answerNumber = data[baseKey]

        if (reversedPointsInDegreeReform.includes(answerKey)) {
          if (answerNumber === 'idk') {
            answerNumber = 'idk'
          } else {
            const indexOfAnswerNumber = answerValues.indexOf(answerNumber)
            answerNumber = answerValuesReversed[indexOfAnswerNumber]
          }
        }
        statObject[baseKey][answerNumber] = statObject[baseKey][answerNumber]
          ? statObject[baseKey][answerNumber] + 1
          : 1
      }
    })
    return statObject
  }, {})
}

// eslint-disable-next-line import-x/no-named-as-default-member
const ColorTable = React.memo(
  ({
    setModalData,
    filteredProgrammes,
    facultyProgrammes,
    setProgramControlsToShow,
    setStatsToShow,
    isBeingFiltered,
    filterValue,
    handleFilterChange,
    form,
    formType,
    showAllProgrammes,
    handleShowProgrammes,
    individualAnswers,
    facultyView,
    dropdownFilter,
    meta,
  }) => {
    const { t } = useTranslation()
    const dispatch = useDispatch()
    const answers = useSelector(state => state.tempAnswers)
    const oldAnswers = useSelector(state => state.oldAnswers)
    const lang = useSelector(state => state.language)

    const currentUser = useSelector(({ currentUser }) => currentUser.data)
    const programmeOwners = useSelector(state => state.studyProgrammes.programmeOwners)
    const year = useSelector(({ filters }) => filters.year)
    const { nextDeadline, draftYear } = useSelector(state => state.deadlines)
    const isDoctoral = useSelector(({ filters }) => filters.isDoctoral)
    const [reverse, setReverse] = useState(false)
    const [sorter, setSorter] = useState('name')

    useEffect(() => {
      dispatch(getAllTempAnswersAction())
      dispatch(getAnswersActionAll())
      if (isAdmin(currentUser)) dispatch(getProgrammeOwners())
    }, [])

    useEffect(() => {
      if (facultyView) {
        setSorter('key')
      }
    }, [facultyView])

    const selectedAnswers = answersByYear({
      year,
      tempAnswers: answers,
      oldAnswers,
      draftYear: draftYear?.year,
      deadline: nextDeadline?.find(d => d.form === form),
      form,
    })

    const sortedAllProgrammes = sortedItems(filteredProgrammes, sorter, lang)
    const sortedFacultyProgrammes = sortedItems(facultyProgrammes, sorter, lang)

    if (reverse) sortedAllProgrammes.reverse()

    const sort = sortValue => {
      setSorter(sortValue)
      setReverse(!reverse)
    }

    let questionsToShow = questions

    if (formType === 'evaluation') {
      questionsToShow = evaluationQuestions
    } else if (formType === 'degree-reform') {
      const degreeReformQuestions = degreeReformIndividualQuestions.filter(q => q.id !== 0)

      questionsToShow = degreeReformQuestions
    } else if (formType === 'meta-evaluation') {
      if (isDoctoral) questionsToShow = metareviewQuestions.filter(a => a.level === 'doctoral')
      else questionsToShow = metareviewQuestions.filter(a => a.level === 'kandimaisteri')
    }
    let tableIds = null

    const generateKey = label => {
      return `${label}_${new Date().getTime()}`
    }

    if (formType === 'degree-reform') {
      tableIds = questionsToShow.reduce((acc, cur) => {
        return [
          ...acc,
          {
            id: `${generateKey(cur.title[lang])}`,
            shortLabel: cur.title[lang],
            type: 'TITLE',
            acual_id: cur.id,
          },
        ]
      }, [])
    } else {
      tableIds = questionsToShow.reduce((acc, cur) => {
        const questionObjects = cur.parts.reduce((acc, cur) => {
          const idIncludes = ['information_needed', 'information_used', 'opinion_differences', 'programme_strengths']
          const typeIs = ['TITLE', 'INFOBOX', 'SELECTION', 'ORDER', 'ACTIONS']

          if (idIncludes.some(el => cur.id.includes(el)) || typeIs.includes(cur.type)) {
            return acc
          }
          return [
            ...acc,
            {
              id: cur.id,
              shortLabel: cur.shortLabel[lang],
              label: cur.label[lang],
              type: cur.no_color ? 'ENTITY_NOLIGHT' : cur.type,
            },
          ]
        }, [])

        return [...acc, ...questionObjects]
      }, [])
    }
    const overallStats = useMemo(() => {
      if (!selectedAnswers) return {}
      return getSortedProgrammes(sortedAllProgrammes, selectedAnswers, form)
    }, [sortedAllProgrammes, selectedAnswers, answers, isBeingFiltered, draftYear])

    const facultyStats = useMemo(() => {
      if (!selectedAnswers) return {}
      return getSortedProgrammes(sortedFacultyProgrammes, selectedAnswers, form)
    }, [sortedFacultyProgrammes, selectedAnswers, answers, isBeingFiltered, draftYear])

    const individualStats = useMemo(() => {
      if (!individualAnswers) return {}
      return getIndividualAnswers(individualAnswers)
    }, [facultyProgrammes, selectedAnswers, individualAnswers, isBeingFiltered, draftYear])

    if (answers.pending || !answers.data || !oldAnswers.data || (isAdmin(currentUser) && !programmeOwners))
      return <CircularProgress />

    const isUniFacultyView = facultyView && facultyView === 'UNI'
    const isUniFacultyViewFiltered = isUniFacultyView && dropdownFilter.length > 0

    let tableClassName = ''
    if (formType === 'evaluation') {
      tableClassName = '-evaluation'
    } else if (meta && !isDoctoral) {
      tableClassName = '-meta-evaluation'
    } else if (meta && isDoctoral) {
      tableClassName = '-meta-doctoral'
    } else if (formType === 'degree-reform') {
      if (!facultyView) {
        tableClassName = '-degree-reform'
      } else {
        tableClassName = '-degree-reform-no-filter'
      }
    }

    let individualAvgText = t('generic:individualAvg')

    if (isUniFacultyView) {
      if (dropdownFilter.length === 0) {
        individualAvgText = t('generic:individualAvgUni')
      } else {
        individualAvgText = t('generic:individualAvgUniSelected')
      }
    }

    const selectorLabel = facultyView ? t('showAllFacultyProgrammes') : t('showAllProgrammes')
    return (
      <>
        {!isUniFacultyView || !isAdmin(currentUser) ? (
          <div
            className="table-container-degree-reform-button"
            style={{ paddingTop: 20, flexDirection: 'row', display: 'flex', alignItems: 'center', gap: '0.5em' }}
          >
            <FormGroup>
              <FormControlLabel
                control={
                  <Switch
                    aria-label={selectorLabel}
                    checked={showAllProgrammes}
                    data-cy="overviewpage-filter-button"
                    onChange={handleShowProgrammes}
                  />
                }
                label={selectorLabel}
              />
            </FormGroup>
          </div>
        ) : null}
        <div className={`overview-color-grid${tableClassName}`}>
          <TableHeader meta={meta} sort={sort} tableIds={tableIds} />
          {facultyView ? (
            <>
              <div className="table-container" style={{ paddingTop: 20 }}>
                {individualAvgText}
              </div>
              <div className="table-container" style={{ paddingTop: 20 }}>
                <p>
                  {individualAnswers?.length} {t('overview:pcs')}
                </p>
              </div>
              <SummaryRow
                form={form}
                selectedAnswers={selectedAnswers}
                setStatsToShow={setStatsToShow}
                stats={individualStats}
                tableIds={tableIds}
              />
              <div />
              <div className="table-container" style={{ paddingTop: 20 }}>
                {t('generic:universityAvg')}
              </div>
              <div />
              <SummaryRow
                form={form}
                selectedAnswers={selectedAnswers}
                setStatsToShow={setStatsToShow}
                stats={overallStats}
                tableIds={tableIds}
              />
              {isUniFacultyViewFiltered || !isUniFacultyView ? (
                <>
                  <div />
                  <div className="table-container" style={{ paddingTop: 20 }}>
                    {isUniFacultyViewFiltered ? t('generic:chosenFacultyAvg') : t('generic:facultyAvg')}
                  </div>
                </>
              ) : null}
            </>
          ) : (
            <div className="table-container">
              {!facultyView && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5em' }}>
                  <TextField
                    data-cy="overviewpage-filter"
                    onChange={handleFilterChange}
                    placeholder={t('programmeFilter')}
                    size="small"
                    style={{ marginBottom: '0.5em' }}
                    value={filterValue}
                  />
                  <ManageSearchIcon fontSize="small" sx={{ display: 'block', flexShrink: 0, pointerEvents: 'none' }} />
                </div>
              )}
            </div>
          )}

          {!isUniFacultyView || isUniFacultyViewFiltered ? (
            <>
              {' '}
              <div />
              <SummaryRow
                form={form}
                selectedAnswers={selectedAnswers}
                setStatsToShow={setStatsToShow}
                stats={facultyView ? facultyStats : overallStats}
                tableIds={tableIds}
              />
            </>
          ) : null}
          <div className="sticky-header" style={{ marginTop: '1em' }} />
          {!showAllProgrammes && facultyView
            ? sortedFacultyProgrammes.map(p => {
                return (
                  <TableRow
                    form={form}
                    formType={formType}
                    key={p.key}
                    p={p}
                    selectedAnswers={selectedAnswers}
                    setModalData={setModalData}
                    setProgramControlsToShow={setProgramControlsToShow}
                    tableIds={tableIds}
                  />
                )
              })
            : sortedAllProgrammes.map(p => {
                return (
                  <TableRow
                    form={form}
                    formType={formType}
                    key={p.key}
                    p={p}
                    selectedAnswers={selectedAnswers}
                    setModalData={setModalData}
                    setProgramControlsToShow={setProgramControlsToShow}
                    tableIds={tableIds}
                  />
                )
              })}
        </div>
      </>
    )
  }
)

export default ColorTable
