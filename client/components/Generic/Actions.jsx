import { useState } from 'react'
import { useSelector } from 'react-redux'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import { useTranslation } from 'react-i18next'
import Divider from '@mui/material/Divider'
import { colors } from '../../util/common'
import { formKeys } from '../../../config/data'
import ActionElement from './ActionElement'
import './Generic.scss'
import ProgrammeAnswerSummaryList from './ProgrammeAnswerSummaryList'

const Actions = ({
  id,
  label,
  description,
  form,
  required,
  extrainfo,
  programme,
  summaryData,
  questionLevel,
  isArviointi = false,
}) => {
  const { t } = useTranslation()
  const formData = useSelector(state => state.form.data)

  const actionsList = Object.keys(formData).filter(questionId => questionId.includes(id)) || []
  const lang = useSelector(state => state.language)
  const [showText, setShowText] = useState({})
  const [showSpecific, setShowSpecific] = useState([])
  const onlyBc = programme === 'H74'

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
        padding: 1,
      }
    }
    return {
      padding: 1,
    }
  }

  let subTitle = null
  if (form === formKeys.EVALUATION_COMMTTEES) {
    if (id.indexOf('-bachelor') > -1) {
      if (!isArviointi) {
        subTitle = t('formView:bachelorUniForm')
      } else {
        subTitle = `${t('bachelor')}`
      }
    } else if (id.indexOf('-master') > -1) {
      if (!isArviointi) {
        subTitle = t('formView:masterUniForm')
      } else {
        subTitle = `${t('master')}`
      }
    } else if (id.indexOf('-doctoral') > -1) {
      if (!isArviointi) {
        subTitle = t('formView:doctoralUniForm')
      } else {
        subTitle = `${t('doctoral')}`
      }
    } else if (id.indexOf('-overall') > -1) {
      subTitle = `${t('formView:overallActionSummaryTitle')}`
    }
  }

  const summaryTitle =
    form === formKeys.EVALUATION_COMMTTEES
      ? 'formView:universityActionSummaryTitle'
      : 'formView:facultyActionSummaryTitle'

  const showSummary =
    (form === formKeys.EVALUATION_COMMTTEES && subTitle === t('formView:bachelorUniForm')) ||
    form === formKeys.EVALUATION_FACULTIES

  const showDescription = subTitle === t('formView:bachelorUniForm') || form !== 6

  const actionRenderList = actionsList.length > 0 ? actionsList : ['action-1']

  return (
    <div
      className="form-entity-area"
      style={{
        borderLeft: isArviointi ? 0 : '5px solid',
        borderColor: colors.background_black,
        padding: '1em',
      }}
    >
      {id.indexOf('-bachelor') === -1 && <Divider />}
      {showDescription ? (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ maxWidth: '1000px' }}>
              <h2>
                {label}{' '}
                {required ? <span style={{ color: colors.red, marginLeft: '0.2em', fontWeight: '600' }}>*</span> : null}
              </h2>
            </div>
          </div>
          <div
            className="entity-description"
            style={{
              lineHeight: 2,
              backgroundColor: colors.background_beige,
              padding: '1em',
              borderRadius: '5px',
              margin: '1em 0',
            }}
          >
            <p> {description}</p>
            <p className="form-question-extrainfo">{extrainfo}</p>
          </div>
        </>
      ) : null}
      {questionLevel ? <h3>{questionLevel[lang]}</h3> : null}

      {showSummary ? (
        <div className="summary-container">
          <h4>{t(summaryTitle)}</h4>
          <div className="summary-grid" data-cy={`${id}-summary`}>
            {form === formKeys.EVALUATION_FACULTIES && (
              <Grid
                container
                direction="row"
                sx={{
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                }}
                columns={3}
              >
                <Box sx={getStyleForm('bachelor')} maxWidth={300}>
                  {t('bachelor')}
                </Box>
                <Box sx={getStyleForm('master')} maxWidth={300}>
                  {t('master')}
                </Box>
                <Box sx={getStyleForm('doctoral')} maxWidth={300}>
                  {t('doctoral')}
                </Box>

              </Grid>
            )}

            {form === formKeys.EVALUATION_FACULTIES && (
              <Grid
                container
                direction="row"
                sx={{
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                }}
                columns={formKeys.EVALUATION_COMMTTEES ? 1 : 3}
              >
                <Box maxWidth={300}>
                  <ProgrammeAnswerSummaryList
                    data={summaryData.bachelor}
                    handleShowSpecific={handleShowSpecific}
                    lang={lang}
                    onlyBc={false}
                    showSpecific={showSpecific}
                    showText={showText.bachelor}
                  />
                  <Button onClick={() => handleShowText('bachelor', !showText.bachelor)}>
                    {showText?.level === 'bachelor' ? t('formView:hideAnswers') : t('formView:showAnswers')}
                  </Button>
                </Box>
                <Box maxWidth={300}>
                  <ProgrammeAnswerSummaryList
                    data={summaryData.master}
                    handleShowSpecific={handleShowSpecific}
                    lang={lang}
                    onlyBc={onlyBc}
                    showSpecific={showSpecific}
                    showText={showText.master}
                  />
                  <Button onClick={() => handleShowText('master', !showText.master)}>
                    {showText?.level === 'master' ? t('formView:hideAnswers') : t('formView:showAnswers')}
                  </Button>
                </Box>
                <Box maxWidth={300}>
                  <ProgrammeAnswerSummaryList
                    data={summaryData.doctoral}
                    handleShowSpecific={handleShowSpecific}
                    lang={lang}
                    onlyBc={onlyBc}
                    showSpecific={showSpecific}
                    showText={showText.doctoral}
                  />
                  <Button  onClick={() => handleShowText('doctoral', !showText.doctoral)}>
                    {showText?.level === 'doctoral' ? t('formView:hideAnswers') : t('formView:showAnswers')}
                  </Button>
                </Box>
              </Grid>
            )}
            {form === formKeys.EVALUATION_COMMTTEES && (
              <Box maxWidth={300}>
                <ProgrammeAnswerSummaryList
                  data={summaryData.faculty}
                  handleShowSpecific={handleShowSpecific}
                  lang={lang}
                  onlyBc={onlyBc}
                  showSpecific={showSpecific}
                  showText={showText.faculty}
                />
                <Button onClick={() => handleShowText('faculty', !showText.faculty)}>
                  {showText?.level === 'faculty' ? t('formView:hideAnswers') : t('formView:showAnswers')}
                </Button>
              </Box>
            )}

            <Container sx={{ display: 'flex', flexWrap: 'wrap', flexDirection: 'row' }}>
              {showText.level
                ? Object.keys(summaryData[showText.level]).map(programmeKey => {
                    return (
                      <div key={programmeKey} style={{ marginRight: 1, marginTop: 1, flex: 1, width: 300 }}>
                        <p
                          key={`${summaryData[showText.level][programmeKey].programme[lang]}`}
                          style={{ height: '3em' }}
                        >
                          <span className="answer-circle-blue" />{' '}
                          <span
                            className="programme-list-button"
                            onClick={() => handleShowSpecific(programmeKey)}
                            style={{ marginLeft: 1, fontSize: 16 }}
                          >
                            {summaryData[showText.level][programmeKey].programme[lang]}
                          </span>
                        </p>
                        {(showText || showSpecific[programmeKey]) && summaryData[showText.level][programmeKey] ? (
                          <>
                            {summaryData[showText.level][programmeKey].text.map((answer, i) => {
                              if (!(answer.title.length > 2) && !(answer.content?.length > 2)) {
                                // eslint-disable-next-line react/no-array-index-key
                                return <div key={`${id}-${programmeKey}-${i}`}> </div>
                              }
                              return (
                                // eslint-disable-next-line react/no-array-index-key
                                <Box minWidth={200} maxWidth={250} key={`${id}-${programmeKey}-${i}`}>
                                  <Card variant="outlined" sx={{ marginRight:1, marginBottom: 1 }}>
                                    <CardContent>
                                      <Typography variant="light">{answer.title}</Typography>
                                      <Typography variant="lightSmall">{answer.content}</Typography>
                                    </CardContent>
                                  </Card>
                                </Box>
                              )
                            })}
                          </>
                        ) : null}
                      </div>
                    )
                  })
                : null}
            </Container>
          </div>
        </div>
      ) : null}
      {subTitle ? <h3>{subTitle}</h3> : null}
      <Typography variant="h3">{t('formView:developmentArea')}</Typography>
      {actionRenderList.map((action, index) => {
        return <ActionElement form={form} id={id} index={index + 1} key={`action-${index + 1}`} />
      })}
    </div>
  )
}

export default Actions
