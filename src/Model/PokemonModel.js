const config = require('../../config/config.pokeapi');


exports.findAll = async () =>  {

    // Definir un tableau pour stocker les pokemons
    let pokemons = [];


    // Faire une requête à l'API PokeAPI pour récupérer les pokémons
    try {
        const response = await fetch(config.url);
        const data = await response.json();
        
        pokemons = data.results;

    } catch (error) {
        console.error('Erreur lors de la récupération des Pokémons :', error);
    }

    // Ajouter l'ID et l'URL de l'image à chaque Pokémon
    pokemons = pokemons.map((pokemon, index) => {
        const urlParts = pokemon.url.split('/');
        const id = urlParts[urlParts.length - 2];

        return {
            id: id,
            name: pokemon.name,
            url: pokemon.url,
            image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
        };
    });

    return pokemons;
}

exports.findOne = async (id) => {
    let pokemon = null;
    
    try {
        const response = await fetch(`${config.url}/${id}`);
        pokemon = await response.json();
    } catch (error) {
        console.error('Erreur lors de la récupération du Pokémon :', error);
    }

    return pokemon;
}
