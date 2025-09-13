import React from 'react'
import { Link } from 'react-router-dom'

export const notFound = () => {
  return (
    <div className='not-found'>
      <h1>Pagenot found</h1>
      <p>the page cannot find</p>
      <link to="/">Back to home</link>
    </div>
  )
}


