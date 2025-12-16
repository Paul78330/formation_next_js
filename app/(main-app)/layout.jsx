import React from 'react'
import Navbar from '@/app/(main-app)/components/Navbar';

function layout({children}) {
  return (
    <>
      <Navbar />
        {children}
    </>
  )
}

export default layout