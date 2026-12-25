import { useSelector } from 'react-redux'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown'
import ReactMarkdown from 'react-markdown'
import { useGetOrganisationDataQuery } from '../../../redux/organisation'
import { CircularProgress } from '@mui/material'

const FacultyCellModal = ({ modalData, t }) => {
  const lang = useSelector(state => state.language)
  const { data, isFetching } = useGetOrganisationDataQuery()
  if (isFetching) return <CircularProgress />
  // TODO: check whether accordion is even needed
  return (
    <>
      <div
        style={{
          paddingBottom: '1em',
        }}
      >
        {modalData.programme}
      </div>
      <div
        style={{
          fontSize: '1.2em',
        }}
      >
        {modalData?.content?.answer ? (
          <div>
            {modalData.content
              ? Object.entries(modalData.content)
                  .sort((a, b) => {
                    if (a[0] === 'green' && b[0] === 'yellow') return -1
                    if (a[0] === 'yellow' && b[0] === 'red') return -1
                    if (a[0] === 'green' && b[0] === 'red') return -1
                    if (a[0] === 'yellow' && b[0] === 'green') return 1
                    if (a[0] === 'red' && b[0] === 'green') return 1
                    if (a[0] === 'red' && b[0] === 'yellow') return 1
                    return 0
                  })
                  .map(([key, value]) => {
                    return (
                      <Accordion className="modal-accordion-container" exclusive={false} key={`${key}$-{value}`}>
                        <AccordionSummary
                          className={`accordion-title-${key}`}
                          expandIcon={<ArrowDropDownIcon />}
                          aria-controls={value}
                        >
                          <span
                            style={{
                              fontSize: '22px',
                            }}
                          >
                            {' '}
                            {t(`overview:${key}ModalAccordion`)}
                          </span>
                        </AccordionSummary>

                        {value.map(answerContent => {
                          const programmeName = data
                            .find(f => f.code === modalData.facultyKey)
                            .programmes.find(p => p.key === answerContent.programme).name[lang]
                          return (
                            <AccordionDetails
                              className={`accordion-content-${key}`}
                              key={answerContent.programme}
                            >
                              <h4>{programmeName}</h4>
                              <ReactMarkdown>{answerContent.answer}</ReactMarkdown>
                            </AccordionDetails>
                          )
                        })}
                      </Accordion>
                    )
                  })
              : null}
          </div>
        ) : (
          <ReactMarkdown>{modalData.content}</ReactMarkdown>
        )}
      </div>
    </>
  )
}

export default FacultyCellModal
