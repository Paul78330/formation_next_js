import Link from 'next/link'
import React from 'react'

async function page({ params }) { //params est une promesse qui récupère l'id dans l'url
    const { id } = await params; //Destructuration pour extraire l'id des params (params est une promosse de App router)
    console.log('param dans la console:', id); //Affiche l'id dans la console

    //fetch des données du post en fonction de l'id
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const post = await res.json();//Récupération des données du post au format JSON
    console.log(post); //Affiche le post récupéré dans la console
  return (
    <main className='mt-12'>
        <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
        <p className='text-gray-700'>{post.body}</p>
        <Link href="/blog" className='mt-8 inline-block text-blue-500 hover:underline'>
            Retour au blog
        </Link>
    </main>
  )
}

export default page