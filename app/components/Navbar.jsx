"use client"; //Nécessaire pour les composants utilisant des hooks ou des states comme usePathname

import Link from 'next/link'
import React from 'react'
import { usePathname } from 'next/navigation'; //Optionnel, permet de récupérer le path courant
import path from 'path';

function Navbar() {
    

    const pathname = usePathname(); //Optionnel, permet de récupérer le path courant
    console.log("Current path:", pathname); //Optionnel, affiche le path courant dans la console
  return (
    <nav className='flex gap-x-2'>
            <Link href="/" className="underline">Acceuil</Link>
            <Link href="/blog" className="underline">Blog</Link>
            <Link href="/dashboard" className="underline">Dashboard</Link>
            <Link href="/dashboard/rh" className="underline">RH Dashboard</Link>
            <Link href="/dashboard/entreprise" className="underline">Entreprise Dashboard</Link>
            <Link href="/contact"
                className={`underline ${pathname === '/contact' && "bg-green-600"}`}
            >Contact</Link>
    </nav>
  )
}

export default Navbar

/**
 * Le <a> force une navigation complète de la page, rechargant ainsi
 * l'application.
 */