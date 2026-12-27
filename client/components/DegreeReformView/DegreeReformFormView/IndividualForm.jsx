/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import CircularProgress from '@mui/material/CircularProgress'
import NavigationSidebar from '../../FormView/NavigationSidebar'
import bigWheel from '../../../assets/big_wheel.jpg'
import StatusMessage from '../../FormView/StatusMessage'

import { getSingleUsersAnswers } from '../../../redux/formReducer'
import { degreeReformIndividualQuestions as questionData } from '../../../questionData'
import DegreeReformForm from './ProgramForm'

const DegreeReformIndividual = () => {
  const { t } = useTranslation()
  const user = useSelector(state => state.currentUser.data)
  const formData = useSelector(state => state.form)
  const dispatch = useDispatch()
  const lang = useSelector(state => state.language)

  useEffect(() => {
    document.title = `${t('degree-reform-individual')}`
  }, [lang])

  useEffect(() => {
    if (formData.pending) return
    dispatch(getSingleUsersAnswers())
  }, [user])

  const formType = 'degree-reform-individual'
  if (!formData) return <CircularProgress />
  return (
    <div className="form-container" data-cy="reform-individual-form-container" lang={lang}>
      <NavigationSidebar formType={formType} questionData={questionData} />
      <div className="the-form">
        <div className="form-instructions">
          <div className="hide-in-print-mode">
            <img alt="form-header-calendar" className="img-responsive" src={bigWheel} />
          </div>
          <h3 data-cy="formview-title" style={{ marginTop: 10, fontSize: 32, marginBottom: 30 }}>
            {t('degree-reform')}
          </h3>
          <StatusMessage />
        </div>
        <DegreeReformForm formType={formType} questionData={questionData} />
      </div>
    </div>
  )
}
export default DegreeReformIndividual
