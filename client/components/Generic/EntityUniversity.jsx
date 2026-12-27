import { useState } from 'react'
import Grid from '@mui/material/Grid'
import Divider from '@mui/material/Divider'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { PieChart } from 'react-minimal-pie-chart'
import { colors } from '../../util/common'
import ReactMarkdown from 'react-markdown'
import Textarea from './Textarea'
import TrafficLights from './TrafficLights'
import './Generic.scss'

const colorsList = ['green', 'yellow', 'red', 'gray']

const Pie = ({ level, data, onlyBc }) => {
  if (level !== 'bachelor' && onlyBc) {
    return <div />
  }

  return (
    <div className="pie-box">
      <PieChart
        animationEasing="ease-out"
        data={[
          {
            color: '#9dff9d',
            value: data[level]?.green.length ?? 0,
          },
          {
            color: '#ffffb1',
            value: data[level]?.yellow.length ?? 0,
          },
          {
            color: '#ff7f7f',
            value: data[level]?.red.length ?? 0,
          },
          {
            color: '#e6e6e6',
            value: data[level]?.gray.length ?? 0,
          },
        ]}
        paddingAngle={0}
        startAngle={0}
      />
    </div>
  )
}

const ProgrammeListCommittee = ({ data, lang, onlyBc, showText, showSpecific, handleShowSpecific }) => {
  if (onlyBc) {
    return <div />
  }
  return (
    <>
      {colorsList.map(color => {
        return data[color].map(p => {
          return (
            <div key={p.key}>
              <p key={`${p.name[lang]}`}>
                <span className={`answer-circle-${color}`} />{' '}
                <span
                  className="programme-list-button"
                  onClick={() => handleShowSpecific(p.key)}
                  style={{ marginLeft: '0.5em' }}
                >
                  {p.name[lang]}
                </span>
              </p>
              {(showText || showSpecific[p.key]) && data.text[p.key] ? (
                <ReactMarkdown>{data.text[p.key]}</ReactMarkdown>
              ) : null}
            </div>
          )
        })
      })}
    </>
  )
}

const EntityUniversity = ({ id, label, description, required, number, extrainfo, summaryData, form, programme }) => {
  const { t } = useTranslation()
  const lang = useSelector(state => state.language)
  const [showProgrammes, setShowProgrammes] = useState(false)
  const [showText, setShowText] = useState({})
  const [showSpecific, setShowSpecific] = useState([])
  const onlyBc = programme === 'H74'

  const hideLevels = id === 'transition_phase_university'
  const levels = hideLevels ? ['bachelor', 'master'] : ['bachelor', 'master', 'doctoral']

  const handleShowText = level => {
    if (showText.level === level) {
      setShowText({})
      return true
    }

    setShowText({ level })
    return true
  }

  const handleShowSpecific = programme => {
    if (!showSpecific[programme]) {
      setShowSpecific({ ...showSpecific, [programme]: true })
    } else {
      setShowSpecific({ ...showSpecific, [programme]: !showSpecific[programme] })
    }
  }

  const getStyleForm = level => {
    if (showText?.level === level) {
      return {
        fontStyle: 'italic',
        background: '#CDCDCD',
        padding: 2,
      }
    }
    return {
      padding: 2,
    }
  }

  const textAreaLabel = ['faculty_studyprogramme_status', 'faculty_where_are_we_in_five_years'].includes(id)
    ? t('generic:textAreaLabelQ12and13')
    : t('generic:textAreaLabel')

  const universityTitle = {
    level: 'university',
    fi: 'Yliopistotason arviointi',
    en: 'University level evaluation',
    sv: 'Universitetsnivå utvärdering',
  }

  const evaluationTitle = {
    level: 'arviointi',
    fi: 'Arviointiryhmän arvio',
    en: "Evaluation group's assessment",
    sv: 'Bedömningsgruppens bedömning',
  }

  const questionLevels = [universityTitle, evaluationTitle]

  const summaryTitle = form !== 6 ? 'formView:facultySummaryTitle' : 'formView:universitySummaryTitle'

  return (
    <div className="form-entity-area">
      <div className="page-break" />
      <Divider />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ maxWidth: '1000px' }}>
          <h3>
            {number}. {label}{' '}
            {required ? <span style={{ color: colors.red, marginLeft: '0.2em', fontWeight: '600' }}>*</span> : null}
          </h3>
        </div>
      </div>
      {questionLevels.map(object => {
        const isArviointi = object.level === 'arviointi'
        return (
          <div className={`entity-university-container-${object.level}`} key={`uni-${id}-${object.level}`}>
            <h3>{object[lang]}</h3>
            <div className="entity-description">
              {description}
              <p className="form-question-extrainfo">{extrainfo}</p>
            </div>

            <div className="level-lights-container">
              {!onlyBc ? (
                levels.map(level => {
                  if (level === 'doctoral' && hideLevels) return null
                  return (
                    <div className="traffic-light-row" key={level}>
                      <label className="traffic-light-row-label">
                        {!isArviointi ? t(`formView:${level}UniForm`) : t(level)}
                      </label>
                      <TrafficLights form={form} id={`${id}-${object.level}-${level}`} />
                    </div>
                  )
                })
              ) : (
                <div className="traffic-light-row">
                  <label className="traffic-light-row-label">
                    {!isArviointi ? t('formView:bachelorUniForm') : t('bachelor')}
                  </label>
                  <TrafficLights
                    className="traffic-light-row-buttons"
                    form={form}
                    id={`${id}-${object.level}-bachelor`}
                  />
                </div>
              )}
            </div>
            {!isArviointi && (
              <div className="summary-container">
                <h4>{t(summaryTitle)}</h4>
                <div data-cy={`${id}-${object.level}-summary`}>
                  <Grid
                    container
                    direction="row"
                    columns={4}
                    sx={{
                      justifyContent: 'space-between',
                      marginBottom: 1,
                    }}
                  >
                    {levels.map(level => {
                      if (level === 'doctoral' && hideLevels) return null
                      if (onlyBc && level === 'master') return null
                      return (
                        <Box key={`${id}-${object.level}-summary-labels-${level}`} sx={getStyleForm(level)} width={320}>
                          {t(level)}
                        </Box>
                      )
                    })}
                    <Box width={20} />
                  </Grid>
                  <Grid
                    container
                    direction="row"
                    columns={4}
                    sx={{
                      justifyContent: 'space-between',
                      marginBottom: 2,
                    }}
                  >
                    {levels.map(level => {
                      return (
                        <Box key={level} width={320}>
                          <Pie data={summaryData} level={level} onlyBc={onlyBc} />
                          {Object.keys(showText).length > 0 && (
                            <Button
                              onClick={() => handleShowText(level, !showText[level])}
                              style={{ marginTop: '1em' }}
                            >
                              {showText?.level === level ? t('formView:hideAnswers') : t('formView:showAnswers')}
                            </Button>
                          )}
                        </Box>
                      )
                    })}
                    <ArrowDropDownIcon width={20} onClick={() => setShowProgrammes(!showProgrammes)} />
                  </Grid>
                  {Object.keys(showText).length > 0 && (
                    <Grid className="row">
                      {showText.level
                        ? colorsList.map(color => {
                            return summaryData[showText.level][color].map(p => {
                              return (
                                <div key={p.key} style={{ marginRight: '1em', marginTop: '1em' }}>
                                  <p key={`${p.name[lang]}`}>
                                    <span className={`answer-circle-${color}`} />{' '}
                                    <span
                                      className="programme-list-button"
                                      onClick={() => handleShowSpecific(p.key)}
                                      style={{ marginLeft: '0.5em' }}
                                    >
                                      {p.name[lang]}
                                    </span>
                                  </p>
                                  {(Object.keys(showText).length > 0 || showSpecific[p.key]) &&
                                  summaryData[showText.level].text[p.key] ? (
                                    <ReactMarkdown>{summaryData[showText.level].text[p.key]}</ReactMarkdown>
                                  ) : null}
                                </div>
                              )
                            })
                          })
                        : null}
                    </Grid>
                  )}
                  {showProgrammes && Object.keys(showText).length === 0 ? (
                    <Grid
                      container
                      direction="row"
                      columns={4}
                      sx={{
                        justifyContent: 'space-between',
                      }}
                    >
                      {['bachelor', 'master', 'doctoral'].map(level => {
                        if (level === 'doctoral' && hideLevels) return null
                        return (
                          <Box key={`${id}-${object.level}-summary-programme-list-${level}`} width={320}>
                            <ProgrammeListCommittee
                              data={summaryData[level]}
                              handleShowSpecific={handleShowSpecific}
                              lang={lang}
                              onlyBc={false}
                              showSpecific={showSpecific}
                              showText={showText[level]}
                            />
                            <Button onClick={() => handleShowText(level, !showText[level])}>
                              {showText === level ? t('formView:hideAnswers') : t('formView:showAnswers')}
                            </Button>
                          </Box>
                        )
                      })}
                      <Box width={20} />
                    </Grid>
                  ) : null}
                </div>
              </div>
            )}
            <div className="page-break" />
            <Textarea
              EntityLastYearsAccordion={null}
              form={form}
              id={`${id}-${object.level}-bachelor`}
              isArviointi={isArviointi}
              label={textAreaLabel}
              maxLength={3200}
            />
            <Textarea
              EntityLastYearsAccordion={null}
              form={form}
              id={`${id}-${object.level}-master`}
              isArviointi={isArviointi}
              maxLength={3200}
            />
            {!hideLevels && (
              <Textarea
                EntityLastYearsAccordion={null}
                form={form}
                id={`${id}-${object.level}-doctoral`}
                isArviointi={isArviointi}
                maxLength={3200}
              />
            )}
            <div className="page-break" />
          </div>
        )
      })}
    </div>
  )
}

export default EntityUniversity
