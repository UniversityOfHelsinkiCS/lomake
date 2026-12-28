/* eslint-disable react/jsx-no-leaked-render */
import { useState } from 'react'
import { TableCell } from '../Generic/TableComponent'
import { useTranslation } from 'react-i18next'
import { Typography, Button } from '@mui/material'
import { KeyDataMetadata, KeyDataProgramme, ReportData } from '../../../../shared/lib/types'
import { setViewOnly } from '../../../redux/formReducer'
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline'
import { useNotificationBadge } from '../../../hooks/useNotificationBadge'
import Modal from '../Generic/ModalTemplateComponent'
import { TextFieldCard } from '../Generic/TextFieldCard'
import NotificationBadge from '../Generic/NotificationBadge'
import { useAppDispatch, useAppSelector } from '../../../util/hooks'
import { colors } from '../../../util/common'

const ActionsCell = ({
  programmeData,
  metadata,
  reports,
  yearlyHeight,
}: {
  programmeData: KeyDataProgramme
  metadata: KeyDataMetadata[]
  reports: Record<string, ReportData | undefined>
  yearlyHeight?: number
}) => {
  const { renderActionsBadge } = useNotificationBadge()
  const { t } = useTranslation()
  const lang = useAppSelector(state => state.language) as 'fi' | 'en' | 'se'
  const year = `${programmeData.year + 1}`
  const [open, setOpen] = useState(false)

  const dispatch = useAppDispatch()

  const actionsBadgeData = renderActionsBadge(programmeData, metadata, true, reports)
  const backRoundColor =
    programmeData?.additionalInfo?.fi?.includes('Lakkautettu') || programmeData?.koulutusohjelmakoodi.startsWith('DP')
      ? colors.background_gray
      : ''

  const handleOpen = () => {
    dispatch(setViewOnly(true))
    return setOpen(true)
  }

  return (
    <TableCell style={{ backgroundColor: backRoundColor, height: yearlyHeight ?? 65 }}>
      {actionsBadgeData.showBadge && (
        <NotificationBadge
          data-cy={`actionsCellBadge-${programmeData.koulutusohjelmakoodi}`}
          tooltip={t('keyData:missingMeasure')}
          variant="medium"
        />
      )}
      {actionsBadgeData.showIcon && (
        <Button onClick={handleOpen}>
          <ChatBubbleOutlineIcon color="secondary" sx={{ fontSize: 32 }} />
        </Button>
      )}
      <Modal open={open} setOpen={setOpen}>
        <Typography variant="h3">
          {programmeData.koulutusohjelma[lang]} {year}
        </Typography>
        <TextFieldCard
          id={'Toimenpiteet'}
          studyprogrammeKey={programmeData.koulutusohjelmakoodi}
          t={t}
          type={'Measure'}
          year={year}
        />
      </Modal>
    </TableCell>
  )
}

export default ActionsCell
