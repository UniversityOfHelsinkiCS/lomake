import { useState, useEffect, useMemo } from 'react'
import ReactMarkdown from 'react-markdown'
import { Link } from 'react-router'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import CircularProgress from '@mui/material/CircularProgress'
import { filterFromUrl, filterUserProgrammes } from '../../../util/common'
import useDebounce from '../../../util/useDebounce'

import CsvDownload from '../../Generic/CsvDownload'
import CustomModal from '../../Generic/CustomModal'
import { basePath } from '../../../../config/common'
import ColorTable from '../../OverviewPage/ColorTable'
import StatsContent from '../../OverviewPage/StatsContent'
import ProgramControlsContent from '../../OverviewPage/ProgramControlsContent'
import FacultyDropdown from './FacultyDropdown'
import DegreeDropdown from './DegreeDropdown'
import { YearSelector } from '../../Generic/YearSelector'

const MetaOverview = ({
  t,
  lang,
  dispatch,
  faculties,
  programmes,
  form,
  formType,
  showAllProgrammes,
  handleShowAllProgrammes,
}) => {
  const [filter, setFilter] = useState('')

  const [modalData, setModalData] = useState(null)
  const [programControlsToShow, setProgramControlsToShow] = useState(null)
  const [statsToShow, setStatsToShow] = useState(null)
  const debouncedFilter = useDebounce(filter, 200)
  const titleText = `${t('metaevaluation').toUpperCase()}`
  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)

  useEffect(() => {
    const filterQuery = filterFromUrl()
    if (filterQuery) setFilter(filterQuery)
    document.title = t('metaevaluation')
  }, [dispatch, t, lang, programmes])

  const filteredProgrammes = useMemo(() => {
    return filterUserProgrammes(programmes, lang, debouncedFilter)
  }, [programmes, lang, debouncedFilter])

  const handleDropdownFilterChange = value => {
    window.history.pushState({}, '', `${basePath}meta-evaluation?filter=${value}`)
    setFilter(value)
  }

  const handleFilterChange = e => {
    window.history.pushState({}, '', `${basePath}meta-evaluation?filter=${e.target.value}`)
    setFilter(e.target.value)
  }

  const handleClick = event => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const renderModal = () => {
    if (modalData) {
      return (
        <CustomModal borderColor={modalData.color} closeModal={() => setModalData(null)} title={modalData.header}>
          <div style={{ paddingBottom: '1em' }}>{modalData.programme}</div>
          <div style={{ fontSize: '1.2em' }}>
            <ReactMarkdown>{modalData.content}</ReactMarkdown>
          </div>
        </CustomModal>
      )
    }
    if (programControlsToShow) {
      return (
        <CustomModal
          closeModal={() => setProgramControlsToShow(null)}
          title={`${t('overview:accessRights')} - ${programControlsToShow.name[lang]}`}
        >
          <ProgramControlsContent programKey={programControlsToShow.key} />
        </CustomModal>
      )
    }
    if (statsToShow) {
      return (
        <CustomModal closeModal={() => setStatsToShow(null)} title={statsToShow.title}>
          <StatsContent stats={statsToShow.stats} />
        </CustomModal>
      )
    }
    return null
  }

  if (programmes.length < 1) <CircularProgress />

  return (
    <>
      {renderModal()}
      <Container maxWidth={'1500'} sx={{ flexDirection: 'row', display: 'flex', alignItems: 'left' }}>
        <Typography width={450} variant="h2">
          {titleText}
        </Typography>
        <Button
          as={Link}
          sx={{ margin: 1 }}
          data-cy="nav-report"
          to={filter ? `/meta-evaluation/answers?filter=${filter}` : '/meta-evaluation/answers'}
        >
          {t('overview:readAnswers')}
        </Button>
        <Button sx={{ margin: 1 }} as={Link} data-cy="nav-comparison" to="/report?form=7">
          {t('overview:compareAnswers')}
        </Button>
        <YearSelector size="extra-small" />
        <DegreeDropdown marginTop={3} />
        <FacultyDropdown
          faculties={faculties}
          handleFilterChange={handleDropdownFilterChange}
          filter={filter}
          lang={lang}
          programmes={programmes}
          t={t}
        />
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
          sx={{ margin: 1, padding: 1 }}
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
          handleShowProgrammes={handleShowAllProgrammes}
          isBeingFiltered={debouncedFilter !== ''}
          meta
          setModalData={setModalData}
          setProgramControlsToShow={setProgramControlsToShow}
          setStatsToShow={setStatsToShow}
          showAllProgrammes={showAllProgrammes}
        />
      </div>
    </>
  )
}

export default MetaOverview
