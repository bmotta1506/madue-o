const ID = prompt("Ingrese la ID:");
fetch(`https://pokeapi.co/api/v2/pokemon/${ID}`)
    .then(res => res.json())
    .then(data => console.log(`Nombre del pokemon ${ID}:` ,data.name))
    .catch(error => console.log("error: ",error))