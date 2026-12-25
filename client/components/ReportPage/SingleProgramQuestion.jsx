import Grid from '@mui/material/Grid'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown'
import Chip from '@mui/material/Chip'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { formKeys } from '../../../config/data'
import { romanize } from '../../util/common'
import QuestionTitle from './QuestionTitle'

const SingleProgramQuestion = ({ answers, question }) => {
  const { t } = useTranslation()
  const commentAppendix = `${t('comment')}:\n\n`
  const form = useSelector(({ filters }) => filters.form)

  return (
    <Accordion sx={{ marginBottom: 1 }}>
      <AccordionSummary
          expandIcon={<ArrowDropDownIcon />}
          aria-controls={question.labelIndex}
          data-cy={`report-question-${question.id}`}
          id={question.labelIndex}
          key={question.id}
        >
        <Grid
          container
          direction="row"
          sx={{
            justifyContent: "space-between",
          }}
        > 
          <Box width={10} />
          <Box width={1100}>
            <span>
              <small className="question-title">
                {form === formKeys.META_EVALUATION || form === formKeys.FACULTY_MONITORING
                  ? question.title
                  : `${romanize(question.titleIndex)} - ${question.title}`}
              </small>
            </span>
            <p className="question-label">
              {question.labelIndex}. {question.label.toUpperCase()}
            </p>
            <p className="question-description">{question.description}</p>
          </Box>
          <Chip className="question-answered-label" label="1 / 1" size="medium" />
        </Grid>
      </AccordionSummary>
      <Divider />
      <AccordionDetails className="question-content">
        {answers
          ?.sort((a, b) => a.name.localeCompare(b.name))
          .map(programme => (
            <div key={`${question.id}-${programme.key}`}>
              <QuestionTitle answerColors={programme.color} id={question.id} programmeName={programme.name} />
              <ul className="answer-list" data-cy={`report-question-content-${question.id}`}>
                {programme.answer?.split('\n').map((row, index) => (
                  // eslint-disable-next-line react/no-array-index-key
                  <li className="answer-row" key={index}>
                    {row}
                  </li>
                ))}
                {programme.comment ? (
                  <>
                    {commentAppendix}
                    {programme.comment.split('\n').map((row, index) => (
                      // eslint-disable-next-line react/no-array-index-key
                      <li className="answer-row" key={index}>
                        {row}
                      </li>
                    ))}
                  </>
                ) : null}
              </ul>
            </div>
          ))}
      </AccordionDetails>
    </Accordion>
  )
}

export default SingleProgramQuestion
