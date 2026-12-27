/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, useMemo } from 'react'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { Link } from 'react-router'
import { isAdmin } from '../../../../config/common'
import useDebounce from '../../../util/useDebounce'
import { YearSelector } from '../../Generic/YearSelector'

import CustomModal from '../../Generic/CustomModal'
import NoPermissions from '../../Generic/NoPermissions'
import CsvDownload from '../../Generic/CsvDownload'
import { formKeys } from '../../../../config/data'
import FacultyColorTable from './FacultyColorTable'
import ProgramControlsContent from '../../OverviewPage/ProgramControlsContent'
import FacultyCellModal from './FacultyCellModal'

export const FacultyLevelOverview = () => {
  const { t } = useTranslation()
  const [modalData, setModalData] = useState(null)
  const [filter, setFilter] = useState('')
  const debouncedFilter = useDebounce(filter, 200)
  const [programControlsToShow, setProgramControlsToShow] = useState(null)
  const lang = useSelector(state => state.language)
  const currentUser = useSelector(state => state.currentUser.data)
  const faculties = useSelector(({ faculties }) => faculties.data)
  const programmes = useSelector(state => state.studyProgrammes.data)
  const form = formKeys.EVALUATION_FACULTIES
  const formType = 'evaluation'
  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)
  useEffect(() => {
    document.title = `${t('evaluation')}`
  }, [lang])

  const handleFilterChange = ({ target }) => {
    const { value } = target
    setFilter(value)
  }

  const handleClick = event => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const userHasAccessToSomething = Object.keys(currentUser.access).length > 0

  // show faculty overview to those that have access to some programmes in tilannekuvalomake
  const usersProgrammes = useMemo(() => {
    return isAdmin(currentUser) || userHasAccessToSomething ? programmes : []
  }, [programmes, currentUser])

  const filteredFaculties = useMemo(() => {
    if (!faculties) return []
    return faculties.filter(f => {
      if (!userHasAccessToSomething && !isAdmin(currentUser)) {
        return false
      }
      if (f.code === 'UNI') return false
      const name = f.name[lang]
      const { code } = f
      return (
        name.toLowerCase().includes(debouncedFilter.toLowerCase()) ??
        code.toLowerCase().includes(debouncedFilter.toLowerCase())
      )
    })
  }, [usersProgrammes, faculties, lang, debouncedFilter])

  return (
    <>
      {modalData ? (
        <CustomModal borderColor={modalData.color} closeModal={() => setModalData(null)} title={modalData.header}>
          <FacultyCellModal modalData={modalData} t={t} />
        </CustomModal>
      ) : null}
      {programControlsToShow ? (
        <CustomModal
          closeModal={() => setProgramControlsToShow(null)}
          title={`${t('overview:accessRights')} - ${programControlsToShow.name[lang] ?? programControlsToShow.name.en}`}
        >
          <ProgramControlsContent programKey={programControlsToShow.code} />
        </CustomModal>
      ) : null}

      {usersProgrammes.length > 0 ? (
        <>
          <Container maxWidth={'xl'} sx={{ flexDirection: 'row', display: 'flex' }}>
            <Typography variant="h2" sx={{ paddingTop: 3, paddingRight: 5 }}>
              {t('evaluation').toUpperCase()}
            </Typography>
            <Button
              sx={{ marginTop: 2, marginRight: 5, padding: 1 }}
              as={Link}
              data-cy="nav-report"
              to="/report?form=5"
            >
              {t('overview:readAnswers')}
            </Button>
            <YearSelector size="extra-small" />
            <Button
              className="button basic gray csv-download"
              data-cy="csv-download"
              direction="left"
              id="csv-download-button"
              aria-controls={open ? 'csv-download-menu' : undefined}
              aria-haspopup="true"
              aria-expanded={open}
              onClick={handleClick}
              variant="outlined"
              color="disabled"
              sx={{ margin: 2 }}
            >
              {t('overview:csvDownload')}
            </Button>
            <Menu
              id="csv-download-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              slotProps={{
                list: {
                  'aria-labelledby': 'csv-download-button',
                },
              }}
            >
              <MenuItem onClick={handleClose}>
                <CsvDownload form={form} view="overview" wantedData="written" />
              </MenuItem>
              <MenuItem onClick={handleClose}>
                <CsvDownload form={form} view="overview" wantedData="colors" />
              </MenuItem>
            </Menu>
          </Container>
          <div style={{ marginTop: '1em' }}>
            <FacultyColorTable
              faculties={filteredFaculties}
              filterValue={filter}
              form={form}
              formType={formType}
              handleFilterChange={handleFilterChange}
              isBeingFiltered={debouncedFilter !== ''}
              setModalData={setModalData}
              setProgramControlsToShow={setProgramControlsToShow}
              setStatsToShow={null}
            />
          </div>
        </>
      ) : (
        <NoPermissions requestedForm={t('evaluation')} t={t} />
      )}
    </>
  )
}
