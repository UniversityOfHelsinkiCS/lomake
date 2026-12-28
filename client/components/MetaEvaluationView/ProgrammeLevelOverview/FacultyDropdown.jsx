import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormGroup'
import FormLabel from '@mui/material/FormLabel'
import { useTranslation } from 'react-i18next'

const FacultyDropdown = ({ faculties, lang, handleFilterChange, filter }) => {
  const { t } = useTranslation()

  const handleDropdownFilter = facultyCode => {
    if (!facultyCode) {
      handleFilterChange('')
      return
    }
    const faculty = faculties.data.filter(f => f.code === facultyCode)[0]
    handleFilterChange(faculty.code)
  }

  return (
    <FormControl data-cy="faculty-dropdown" sx={{ whiteSpace: 'nowrap', width: 'max-content', marginLeft: 3 }}>
      <FormLabel>{t('chooseFaculty')}</FormLabel>
      <Select
        sx={{ fontSize: 16 }}
        variant="standard"
        placeholder={t('chooseFaculty')}
        value={filter}
        onChange={event => handleDropdownFilter(event.target.value)}
      >
        <MenuItem sx={{ fontSize: 16 }} value="" data-cy="dropdown-item-all">
          {t('report:all')}
        </MenuItem>
        {!faculties.pending
          ? [...faculties.data]
              .sort((a, b) => a.name[lang].localeCompare(b.name[lang]))
              .map(faculty => (
                <MenuItem
                  sx={{ fontSize: 16 }}
                  data-cy={`dropdown-item-${faculty.code}`}
                  key={faculty.code}
                  value={faculty.code}
                >
                  {faculty.name[lang]}
                </MenuItem>
              ))
          : null}
      </Select>
    </FormControl>
  )
}

export default FacultyDropdown
