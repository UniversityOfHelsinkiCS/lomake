import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import './Generic.scss'

const MetaTrafficLights = ({ id }) => {
  const { t } = useTranslation()
  const fieldName = `${id}_light`

  const value = useSelector(({ form }) => form.data[fieldName])

  const viewOnly = true

  const getClassName = color => {
    const tempValue = value
    if (tempValue === color) return `circle-big-${color}-selected${viewOnly ? '' : ' selected-animated'}`

    return `circle-big-${color}${viewOnly ? '' : ' unselected-animated'}`
  }

  return (
    <div style={{ margin: '1em 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', height: '50px' }}>
        <div title={`${t('urgent')}`}>
          <div className={getClassName('red')} data-cy={`color-negative-${id}`} />
        </div>
        <div title={`${t('semiUrgent')}`}>
          <div className={getClassName('yellow')} data-cy={`color-neutral-${id}`} />
        </div>
        <div title={`${t('nonUrgent')}`}>
          <div className={getClassName('green')} data-cy={`color-positive-${id}`} />
        </div>
        <div title={`${t('irrelevant')}`}>
          <div className={getClassName('gray')} data-cy={`color-irrelevant-${id}`} />
        </div>
      </div>
    </div>
  )
}

export default MetaTrafficLights
