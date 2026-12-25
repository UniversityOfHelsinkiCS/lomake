import Grid from '@mui/material/Grid'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import Chip from '@mui/material/Chip'
import Box from '@mui/material/Box'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown'
import { romanize } from '../../util/common'
import { useSelector } from 'react-redux'
import { formKeys } from '../../../config/data'

const DisabledQuestion = ({ question, chosenProgrammes }) => {
  const form = useSelector(({ filters }) => filters.form)

  return (
    <Accordion>
      <AccordionSummary
        disabled
        data-cy={`report-question-disabled-${question.id}`}
        id={question.labelIndex}
        index={question.id}
        expandIcon={<ArrowDropDownIcon />}
        aria-controls={question.labelIndex}
        key={question.id}
      >
        <Grid
          container
          direction="row"
          sx={{
            justifyContent: 'space-between',
          }}
        >
          <Box width={10} />
          <Box maxWidth={1100}>
            <span>
              <small className="question-title-disabled">
                {form === formKeys.FACULTY_MONITORING
                  ? question.title
                  : `${romanize(question.titleIndex)} - ${question.title}`}
              </small>
            </span>
            <p className="question-label-disabled">
              {question.labelIndex}. {question.label.toUpperCase()}
            </p>
            <p className="question-description-disabled">{question.description}</p>
            <p className="question-extrainfo">{question.extrainfo}</p>
          </Box>
          <Chip
            className="question-answered-label"
            data-cy={`answered-label-${question.id}`}
            label={`0 / ${chosenProgrammes.length}`}
            size="medium"
          />
        </Grid>
      </AccordionSummary>
    </Accordion>
  )
}

export default DisabledQuestion
