import { TableCell } from '../Generic/TableComponent'
import { useTranslation } from 'react-i18next'
import { GroupKey, ProgrammeLevel } from '../../../lib/enums'
import { KeyDataMetadata, KeyDataProgramme, ReportData } from '../../../../shared/lib/types'
import { calculateKeyDataColor } from '../../../util/v1'
import { useNotificationBadge } from '../../../hooks/useNotificationBadge'
import { TrafficLight } from '../Generic/TrafficLightComponent'
import NotificationBadge from '../Generic/NotificationBadge'
import { colors } from '../../../util/common'

const getLevel = (level: string) => {
  if (level === 'doctoral') return ProgrammeLevel.Doctor
  if (level === 'master') return ProgrammeLevel.Master
  return ProgrammeLevel.Bachelor
}

const TrafficLightCell = ({
  metadata,
  programmeData,
  groupKey,
  handleModalOpen,
  reports,
  activeYear,
  yearlyHeight,
}: {
  metadata: KeyDataMetadata[]
  programmeData: KeyDataProgramme
  groupKey: GroupKey
  handleModalOpen: (programme: KeyDataProgramme, type: GroupKey) => void
  reports: Record<string, ReportData | undefined>
  activeYear: number
  yearlyHeight?: number
}) => {
  const { renderTrafficLightBadge } = useNotificationBadge()
  const { t } = useTranslation()
  const level = getLevel(programmeData.level)
  const color = calculateKeyDataColor(metadata, programmeData, groupKey, level)
  const shouldRenderBadge = renderTrafficLightBadge(programmeData, groupKey, color, reports)
  const backRoundColor =
    programmeData?.additionalInfo?.fi?.includes('Lakkautettu') || programmeData?.koulutusohjelmakoodi.startsWith('DP')
      ? colors.background_gray
      : ''
  return (
    <TableCell
      data-cy={`trafficlight-table-cell-${programmeData.koulutusohjelmakoodi}-${groupKey}-${activeYear}`}
      onClick={() => handleModalOpen(programmeData, groupKey)}
      style={{ backgroundColor: backRoundColor, height: yearlyHeight ?? 65 }}
    >
      <TrafficLight color={color} variant="medium" />
      {shouldRenderBadge ? (
        <NotificationBadge
          data-cy={`lightCellBadge-${programmeData.koulutusohjelmakoodi}-${groupKey}-${activeYear}`}
          tooltip={t('keyData:missingComment')}
        />
      ) : null}
    </TableCell>
  )
}

export default TrafficLightCell
