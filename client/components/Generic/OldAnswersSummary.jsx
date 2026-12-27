import { useState } from 'react'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'

const colorCircle = color => {
  return <span className={`answer-circle-${color ?? 'gray'}`} />
}

const measuresCount = count => {
  return <span className="measures-count-circle">{count}</span>
}

const SummaryRow = ({ answer, lang, k, years, t }) => {
  const [showText, setShowText] = useState(false)
  return (
    <>
      <Container maxWidth={'xl'}>
        <Grid
          container
          direction="row"
          columns={5}
          sx={{
            justifyContent: 'space-between',
            marginBottom: 2,
          }}
          key={k}
        >
          <Typography width={200}>{answer.details.shortLabel[lang]}</Typography>
          {years.map(year => {
            return (
              <Box component="span" key={year} width={220}>
                {answer[year]?.count ? measuresCount(answer[year].count) : colorCircle(answer[year]?.light)}
              </Box>
            )
          })}
          <ArrowDropDownIcon width={50} onClick={() => setShowText(!showText)} />
        </Grid>
      </Container>
      {showText ? (
        <Container maxWidth={'xl'}>
          <Grid
            container
            direction="row"
            columns={5}
            sx={{
              justifyContent: 'space-between',
            }}
            key={`${k}-text`}
          >
            <Box component="span" width={200}>
              <p style={{ paddingBottom: '1em' }}>
                <i>{answer.details.description[lang]}</i>
              </p>
              <p>
                <i>{answer.details.extrainfo[lang]}</i>
              </p>
            </Box>
            {years.map(year => {
              return (
                <Box component="span" key={year} width={220}>
                  {answer[year].text ?? t('empty')}
                </Box>
              )
            })}
            <Box width={50} />
          </Grid>
        </Container>
      ) : null}
    </>
  )
}

const OldAnswersSummary = ({ partId, relatedYearlyAnswers }) => {
  const { t } = useTranslation()
  const lang = useSelector(state => state.language)

  if (Object.entries(relatedYearlyAnswers).length === 0) {
    return null
  }
  const years = [2021, 2022, 2023]
  const keys = Object.keys(relatedYearlyAnswers)

  return (
    <div className="summary-container">
      <h4>{t('formView:progSummaryTitle')}</h4>
      <div className="summary-grid" data-cy={`${partId}-summary`}>
        <Grid
          container
          direction="row"
          columns={5}
          sx={{
            justifyContent: 'space-between',
            marginBottom: 2,
          }}
        >
          <Box component="span" width={220} />
          {years.map(year => {
            return (
              <Box component="span" width={220} key={year}>
                {year}
              </Box>
            )
          })}
          <Box width={50} />
        </Grid>
        {keys.map(k => {
          return <SummaryRow answer={relatedYearlyAnswers[k]} k={k} key={k} lang={lang} t={t} years={years} />
        })}
      </div>
    </div>
  )
}

export default OldAnswersSummary
