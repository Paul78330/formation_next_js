"use client";//Nécessaire pour les composants qui utilisent des hooks comme usePathname,useContext, etc.
//ou les fonctionnalités du navigateur (événements, localStorage, etc).



import React from 'react';

function error({error,reset}) {
  return (
    <div className='mt-12'>
        <h1 className='text-3xl font-bold text-red-600'>Une erreur est survenue dans la section des utilisateurs.</h1>
        <p className='mt-4 text-gray-700'>{error.message}</p>
        <button 
            onClick={() => reset()} //reset est une fonction fournie par Next.js pour réessayer de rendre le segment de l'arborescence
            className='mt-6 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-200'
        >
            Réessayer
        </button>
    </div>
  )

  //Pour la gestion des erreurs Next prorpose reset qui est un hook permettant de relancer le rendu
  //de la page lorsque l'erreur est survenue. Cependant, reset ne fonctionne que dans les composants client.
}


export default error;