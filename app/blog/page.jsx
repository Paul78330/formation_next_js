import React from 'react'
import Link from 'next/link'

async function page() {

    //jsonplaceholder.typico.com (https://jsonplaceholder.typicode.com/posts) 
    // permet d'avoir des données factices pour les tests

    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await res.json();

    console.log("Posts fetched:", posts); //Affiche les posts récupérés dans la console
  return (
    <main className='mt-12'>
        <h1 className="text-3xl font-bold">Blog</h1>
        <p className="text-lg mb-8">Dernier posts :</p>
        <div 
            className="grid grid-cols-1
                sm:grid-cols-2
                md:grid-cols-3
                lg:grid-cols-4
                gap-4
            ">
            {posts.map((post) => (
                <div key={post.id}
                    className='block p-4 bg-white rounded-lg
                    shadow hover:bg-gray-100 transition duration-200'
                >
                    <Link href={`/blog/${post.id}`}>
                        <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
                        <p className='text-gray-700'>{post.body.substring(0,100)}...</p>
                    </Link>
                </div>
            ))}
            </div>
    </main>
  )
}

export default page