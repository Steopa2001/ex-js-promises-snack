// SNACK 1
// Ottieni il titolo di un post con una Promise.

// Crea una funzione getPostTitle(id) che accetta un id e restituisce una Promise che recupera il titolo di un post dal link https://dummyjson.com/posts/{id}

// Bonus: Ottieni l'intero post con l'autore
// Crea una funzione getPost(id) che recupera l'intero post. Concatena una seconda chiamata che aggiunge una proprietà user che contiene i dati dell'autore, recuperati dalla chiamata https://dummyjson.com/users/{post.userId}.

// const getPostTitle = (id) => {
//     return new Promise((resolve, reject) => {
//         fetch(`https://dummyjson.com/posts/${id}`)
//         .then(res => res.json())
//         .then(post => resolve(post.title))
//         .catch(err => reject(err))
//     })
// }

// getPostTitle(1)
// .then(title => console.log(`Titolo del post:`, title))
// .catch(error => console.error(error))

const getPost = (id) => {
  return new Promise((resolve, reject) => {
    fetch(`https://dummyjson.com/posts/${id}`)
      .then((res) => res.json())
      .then((post) => {
        fetch(`https://dummyjson.com/users/${post.userId}`)
          .then((res) => res.json())
          .then((user) => {
            const result = {
              ...post,
              user,
            };
            resolve(result);
          })
          .catch((err) => console.error(err));
      })
      .catch((err) => reject(err));
  });
};

getPost(1)
  .then((post) => console.log(`Post completo:`, post))
  .catch((error) => console.error(error));

//-----------------------------------------------------------------------------------------------------------

// SNACK 2
// Crea la funzione lanciaDado() che restituisce una Promise che, dopo 3 secondi, genera un numero casuale tra 1 e 6. Tuttavia, nel 20% dei casi, il dado si "incastra" e la Promise va in reject.

const lanciaDado = () => {
  return new Promise((resolve, reject) => {
    console.log('sto lanciando il dado...');
    setTimeout(() => {
        const isIncastrato = Math.random() < 0.2;
        if(isIncastrato){
            reject('Il dado si è incastrato! Riprova.')
        } else{
            const risultato =    Math.floor(Math.random() * 6) + 1;
            resolve(risultato)
        }
    }, 3000);
  });
};
lanciaDado()
  .then((risultato) => console.log("Il dado ha lanciato:", risultato))
  .catch((err) => console.error(err));
