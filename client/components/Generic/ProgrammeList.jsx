import { Fragment } from 'react'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown'
import HandshakeOutlinedIcon from '@mui/icons-material/HandshakeOutlined'
import { sortedItems } from '../../util/common'
import './Generic.scss'
import { formKeys } from '../../../config/data'

const Programme = ({ dataCy, p, lang, selectedFaculties, form }) => {
  return (
    <Fragment key={p.key}>
      <span data-cy={dataCy} style={{ cursor: 'pointer' }}>
        {p.name[lang]}
      </span>
      {form &&
      form !== formKeys.EVALUATION_FACULTIES &&
      form !== formKeys.FACULTY_MONITORING &&
      !selectedFaculties.includes(p.primaryFaculty.code) &&
      !selectedFaculties.includes('allFaculties') ? (
        <HandshakeOutlinedIcon fontSize="medium" />
      ) : null}
    </Fragment>
  )
}

const facultyLabels = {
  nowShowing: 'generic:nowShowing:faculties',
  chooseMore: 'generic:chooseMore:faculties',
}

const programmeLabels = {
  nowShowing: 'generic:nowShowing:programmes',
  chooseMore: 'generic:chooseMore:programmes',
}

const ProgrammeList = ({ programmes, setPicked, picked }) => {
  const { t } = useTranslation()
  const lang = useSelector(state => state.language)
  const selectedFaculties = useSelector(({ filters }) => filters.faculty)
  const form = useSelector(state => state.filters.form)

  const addToList = programme => {
    if (!picked.includes(programme)) {
      setPicked(() => [...picked, programme])
    }
  }

  const labels =
    form === formKeys.EVALUATION_FACULTIES || form === formKeys.FACULTY_MONITORING ? facultyLabels : programmeLabels
  return (
    <>
      <Typography variant="regular">Choose programmes</Typography>
      <Accordion data-cy="report-programmes-list" sx={{ maxHeight: '400px', overflowY: 'auto' }}>
        <AccordionSummary
          data-cy="report-select-all-accordion"
          expandIcon={<ArrowDropDownIcon />}
          aria-controls={t(labels.nowShowing)}
        ></AccordionSummary>
        <AccordionDetails>
          <p className="list-header">{t(labels.nowShowing)}</p>
          {programmes.all.length > 0 ? (
            <Fragment key={programmes}>
              {sortedItems(programmes.all, 'name', lang).map(p => {
                let pKey = p.key
                if (form === formKeys.EVALUATION_FACULTIES || form === formKeys.FACULTY_MONITORING) {
                  pKey = p.code
                }
                return (
                  programmes.chosen.includes(p) && (
                    <p className="list-included" key={pKey} onClick={() => addToList(p)} role="presentation">
                      <Programme
                        dataCy={`report-list-programme-${pKey}`}
                        form={form}
                        lang={lang}
                        p={p}
                        selectedFaculties={selectedFaculties}
                      />
                    </p>
                  )
                )
              })}
              <Divider />
              <p className={`list-header${programmes.chosen.length === 0 ? '-alert' : ''}`}>
                {t(`${labels.chooseMore}`)}
              </p>
              {sortedItems(programmes.all, 'name', lang).map(p => {
                let pKey = p.key
                if (form === formKeys.EVALUATION_FACULTIES || form === formKeys.FACULTY_MONITORING) {
                  pKey = p.code
                }
                return (
                  !programmes.chosen.includes(p) && (
                    <p className="list-excluded" key={pKey} onClick={() => addToList(p)} role="presentation">
                      <Programme
                        dataCy={`report-list-programme-${pKey}`}
                        form={form}
                        lang={lang}
                        p={p}
                        selectedFaculties={selectedFaculties}
                      />
                    </p>
                  )
                )
              })}
            </Fragment>
          ) : (
            <h4>{t('noData')}</h4>
          )}
        </AccordionDetails>
      </Accordion>
      <Button variant="outlined" data-cy="report-select-all" onClick={() => setPicked(programmes.all)}>
        {t('selectAll')}
      </Button>
      <Button variant="outlined" color="disabled" onClick={() => setPicked([])}>
        {t('clearSelection')}
      </Button>
    </>
  )
}

export default ProgrammeList
