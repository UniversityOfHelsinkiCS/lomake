import { useRef } from 'react'
import { useSelector } from 'react-redux'
import Divider from '@mui/material/Divider'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import { useTranslation } from 'react-i18next'
import { getLabel } from '../../util/common'
import NoPermissions from '../Generic/NoPermissions'
import PDFDownload from '../Generic/PDFDownload'
import SingleProgramQuestion from './SingleProgramQuestion'
import Question from './Question'
import DisabledQuestion from './DisabledQuestion'
import './ReportPage.scss'

const WrittenAnswers = ({
  year,
  usersProgrammes,
  chosenProgrammes,
  allAnswers,
  questionsList,
  meta = false,
}) => {
  const { t } = useTranslation()
  const componentRef = useRef()
  const questions = useSelector(({ filters }) => filters.questions)

  const checkIfContent = question => {
    const answer = allAnswers.get(question.id)
    if (!answer) return false
    return answer.some(a => a.answer || a.comment)
  }

  // (!metaEvaluation) to check if both are true
  if (!meta && usersProgrammes.length < 1) return <NoPermissions requestedForm={t('report:reportPage')} t={t} />

  if (allAnswers.size < 1) {
    return <h3 data-cy="report-no-data">{t('noData')}</h3>
  }

  return (
    <div ref={componentRef}>
      <Grid container className="header">
        <Grid direction="row" className="no-print">
          <Grid direction="column" floated="right">
            <div className="side-note-large">
              <PDFDownload componentRef={componentRef} />
            </div>
            <p><strong>{t('report:pdfNotification')}</strong></p>
          </Grid>
        </Grid>
      </Grid>
      <Grid
        container
        direction="row"
        sx={{
          justifyContent: "space-around",
          alignItems: "left",
        }}
      >
        <Typography variant='h4'>
          {t('report:question')}
        </Typography>
        <Typography variant='h4'>
          {year} - {t('writtenAnswers')}
        </Typography>
        <Typography variant='h4'>
          {t('report:answered')} / {t('allProgrammes')}
        </Typography>
      </Grid>
      <Divider />

        {questionsList.map(
          question =>
            questions.selected.includes(getLabel(question)) &&
            (checkIfContent(question) ? (
              <div key={question.id}>
                {chosenProgrammes.length === 1 ? (
                  <SingleProgramQuestion
                    answers={allAnswers.get(question.id).filter(p => p.answer || p.comment)}
                    question={question}
                  />
                ) : (
                  <Question
                    answers={allAnswers.get(question.id).filter(p => p.answer || p.comment)}
                    chosenProgrammes={chosenProgrammes}
                    meta
                    question={question}
                    year={year}
                  />
                )}
                <Divider />
              </div>
            ) : (
              <div key={question.id}>
                <DisabledQuestion chosenProgrammes={chosenProgrammes} question={question} />
                <Divider />
              </div>
            ))
        )}
    </div>
  )
}

export default WrittenAnswers
