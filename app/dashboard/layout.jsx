import React from 'react'
import Link from 'next/link'

function layout({children}) {
  return (
    <div>
        <nav className='flex gap-x-2'>
        <Link className="underline" href="/dashboard/entreprise">Dashboard finance</Link>
        <Link className="underline" href="/dashboard/rh">Dashboard RH</Link>
    </nav>
      {children}
    </div>
  )
}

//il est important de passer le prop.children pour que les pages enfants s'affichent dans le layout
//Autrement, seul le contenu du layout sera affiché

export default layout