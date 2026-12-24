/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { getProgrammesUsersAction } from '../../redux/programmesUsersReducer'
import ProgramControlsUsers from './ProgramControlsUsers'
import { useGetJoryMapQuery } from '../../redux/organisation'
import { organisationCodeToIam } from '../../../config/common'

const OwnerAccordionContent = ({ programKey }) => {
  const dispatch = useDispatch()
  const [dataLoading, setDataLoading] = useState(false)
  const [dataReady, setDataReady] = useState(false)
  const usersPending = useSelector(({ programmesUsers }) => programmesUsers.pending)
  const { data = [], isFetching } = useGetJoryMapQuery()
  const programJoryIam = organisationCodeToIam(programKey, data)

  useEffect(() => {
    setDataLoading(true)
    dispatch(getProgrammesUsersAction(programKey))
  }, [])

  useEffect(() => {
    if (!usersPending && dataLoading) {
      setDataReady(true)
      setDataLoading(false)
    }
  }, [usersPending])

  if (!dataReady || isFetching) return null

  return (
    <>
      <h4>{programJoryIam}</h4>
      <ProgramControlsUsers joryIam={programJoryIam} programme={programKey} />
    </>
  )
}

export default OwnerAccordionContent
