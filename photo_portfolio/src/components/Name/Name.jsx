import { useState } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import './Name.css'

export default function Name() {
  const isPhone = useMediaQuery('(max-width: 768px)')

  return (
    <>
      {isPhone ? <h1 className="main-header">F.</h1> : <h1 className="main-header">FELICIANO.</h1>}
    </>
  )
}