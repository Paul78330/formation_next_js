import React from 'react'

async function page() {

    //Il faut un appel API pour récupérer les utilisateurs
    // const users = await new Promise((resolve) => {
    //     setTimeout(() => {
    //         resolve([
    //             {id:1, name:'John Doe'},
    //             {id:2, name:'Jane Smith'},
    //             {id:3, name:'Alice Johnson'}
    //         ]);
    //     }, 5000);
    // // });//Simule un delai de 2 secondes qui nous permet de voir le loading state
    
    // console.log("Users fetched:", users); //Affiche les utilisateurs récupérés dans la console

    //Un faux API pour les utilisateurs
    const users = await new Promise((resolve, reject) => {
        setTimeout(() => reject(new Error("Échec de la récupération des utilisateurs.")), 2000);        
    });//Simule un delai de 3 secondes puis rejette une erreur

    console.log(users); 
  return (
    <main className='mt-12'>
        <h1 className="text-3xl font-bold">Users</h1>
    </main>
  )
}

export default page