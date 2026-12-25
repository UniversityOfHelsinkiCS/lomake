import { useState, useRef } from 'react'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import FormGroup from '@mui/material/FormGroup'
import FormControlLabel from '@mui/material/FormControlLabel'
import Switch from '@mui/material/Switch'
import Grid from '@mui/material/Grid'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'
import { getLabel } from '../../util/common'
import { formKeys } from '../../../config/data'

import PDFDownload from '../Generic/PDFDownload'
import ColorLegend from '../Generic/ColorLegend'
import PieChart from './PieChart'

const ColorAnswers = ({ year, allAnswers, questionsList, chosenProgrammes, setActiveTab, setShowing }) => {
  const { t } = useTranslation()
  const [showEmpty, setShowEmpty] = useState(true)
  const componentRef = useRef(null)
  const questions = useSelector(({ filters }) => filters.questions)
  const form = useSelector(({ filters }) => filters.form)
  if (chosenProgrammes.length < 1 || allAnswers.size < 1) {
    return <h3 data-cy="report-no-data">{t('noData')}</h3>
  }

  const showFacultyPie = form === formKeys.EVALUATION_FACULTIES
  return (
    <div className="tab-pane" ref={componentRef}>
      <Grid container spacing={2} className="header">
        <Grid direction="row" sx={{ justifyContent: 'center', alignItems: 'center' }} className="no-print">
          <Grid direction="column" size={12} floated="right">
            <div>
              <PDFDownload componentRef={componentRef} />
            </div>
            <p>
              <strong>{t('report:pdfNotification')}</strong>
            </p>
          </Grid>
        </Grid>
        <Grid direction="column" floated="center" size={12}>
          <Typography variant="h5">
            {year} - {t('trafficLights')}
          </Typography>
        </Grid>
      </Grid>
      <Divider />
      <Grid container columns={2} spacing={2}>
        <Grid direction="column" sx={{ justifyContent: 'center', alignItems: 'center' }}>
          <ColorLegend />
        </Grid>
        <Grid direction="column" sx={{ justifyContent: 'center', alignItems: 'center' }}>
          <FormGroup>
            <FormControlLabel
              control={<Switch checked={showEmpty} onChange={() => setShowEmpty(!showEmpty)} name="showEmpty" />}
              label={
                form === formKeys.EVALUATION_FACULTIES || form === formKeys.FACULTY_MONITORING
                  ? t('comparison:emptyFacultyAnswers')
                  : t('comparison:emptyAnswers')
              }
            />
          </FormGroup>
        </Grid>
      </Grid>
      <Divider />
      <div style={{ paddingTop: '2em' }}>
        <Grid container sx={{ justifyContent: 'center', alignItems: 'center' }} columns={3}>
          {questionsList.map(
            question =>
              allAnswers.get(question.id) &&
              !question.no_color &&
              questions.selected.includes(getLabel(question)) && (
                <div key={question.id}>
                  {showFacultyPie ? (
                    <>
                      {['bachelor', 'master', 'doctoral'].map(level => {
                        return (
                          <PieChart
                            answers={allAnswers.get(question.id)}
                            chosenProgrammes={chosenProgrammes}
                            form={form}
                            key={`${question.id}-${level}`}
                            level={level}
                            question={question}
                            setActiveTab={setActiveTab}
                            setShowing={setShowing}
                            showEmpty={showEmpty}
                          />
                        )
                      })}
                    </>
                  ) : (
                    <PieChart
                      answers={allAnswers.get(question.id)}
                      chosenProgrammes={chosenProgrammes}
                      form={form}
                      question={question}
                      setActiveTab={setActiveTab}
                      setShowing={setShowing}
                      showEmpty={showEmpty}
                    />
                  )}
                </div>
              )
          )}
        </Grid>
      </div>
    </div>
  )
}

export default ColorAnswers
