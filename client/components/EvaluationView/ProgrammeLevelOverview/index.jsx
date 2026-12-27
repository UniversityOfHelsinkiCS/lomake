/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import ReactMarkdown from 'react-markdown'
import { Link } from 'react-router'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import CsvDownload from '../../Generic/CsvDownload'
import { filterFromUrl } from '../../../util/common'
import { useVisibleOverviewProgrammes } from '../../../util/overview'
import { YearSelector } from '../../Generic/YearSelector'
import useDebounce from '../../../util/useDebounce'
import CustomModal from '../../Generic/CustomModal'
import NoPermissions from '../../Generic/NoPermissions'
import { formKeys } from '../../../../config/data'
import ColorTable from '../../OverviewPage/ColorTable'
import StatsContent from '../../OverviewPage/StatsContent'
import ProgramControlsContent from '../../OverviewPage/ProgramControlsContent'

const ProgrammeLevelOverview = () => {
  const { t } = useTranslation()
  const [filter, setFilter] = useState('')
  const [modalData, setModalData] = useState(null)
  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)
  const [programControlsToShow, setProgramControlsToShow] = useState(null)
  const [statsToShow, setStatsToShow] = useState(null)
  const [showAllProgrammes, setShowAllProgrammes] = useState(false)

  const debouncedFilter = useDebounce(filter, 200)
  const currentUser = useSelector(({ currentUser }) => currentUser)
  const lang = useSelector(state => state.language)
  const programmes = useSelector(({ studyProgrammes }) => studyProgrammes.data)
  const form = formKeys.EVALUATION_PROGRAMMES
  const formType = 'evaluation'

  useEffect(() => {
    const filterQuery = filterFromUrl()
    if (filterQuery) {
      setFilter(filterQuery)
    }
  }, [])

  useEffect(() => {
    document.title = `${t('evaluation')}`
  }, [lang])

  const handleFilterChange = ({ target }) => {
    const { value } = target
    setFilter(value)
  }

  const handleShowProgrammes = () => {
    setShowAllProgrammes(!showAllProgrammes)
  }

  const handleClick = event => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }
  const usersProgrammes = useVisibleOverviewProgrammes({ currentUser, programmes, showAllProgrammes, form })

  const filteredProgrammes = useMemo(() => {
    return usersProgrammes.filter(prog => {
      const name = prog.name[lang]
      const code = prog.key
      return (
        name.toLowerCase().includes(debouncedFilter.toLowerCase()) ??
        code.toLowerCase().includes(debouncedFilter.toLowerCase())
      )
    })
  }, [usersProgrammes, lang, debouncedFilter])

  return (
    <>
      {modalData ? (
        <CustomModal borderColor={modalData.color} closeModal={() => setModalData(null)} title={modalData.header}>
          <>
            <div style={{ paddingBottom: '1em' }}>{modalData.programme}</div>
            <div style={{ fontSize: '1.2em' }}>
              <ReactMarkdown>{modalData.content}</ReactMarkdown>
            </div>
          </>
        </CustomModal>
      ) : null}

      {programControlsToShow ? (
        <CustomModal
          closeModal={() => setProgramControlsToShow(null)}
          title={`${t('overview:accessRights')} - ${programControlsToShow.name[lang] ?? programControlsToShow.name.en}`}
        >
          <ProgramControlsContent programKey={programControlsToShow.key} />
        </CustomModal>
      ) : null}

      {statsToShow ? (
        <CustomModal closeModal={() => setStatsToShow(null)} title={statsToShow.title}>
          <StatsContent stats={statsToShow.stats} />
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
          <div>
            <ColorTable
              filterValue={filter}
              filteredProgrammes={filteredProgrammes}
              form={form}
              formType={formType}
              handleFilterChange={handleFilterChange}
              handleShowProgrammes={handleShowProgrammes}
              isBeingFiltered={debouncedFilter !== ''}
              setModalData={setModalData}
              setProgramControlsToShow={setProgramControlsToShow}
              setStatsToShow={setStatsToShow}
              showAllProgrammes={showAllProgrammes}
            />
          </div>
        </>
      ) : (
        <NoPermissions requestedForm={t('evaluation')} t={t} />
      )}
    </>
  )
}

export default ProgrammeLevelOverview
