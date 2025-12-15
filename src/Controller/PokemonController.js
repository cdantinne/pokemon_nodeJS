const PokemonModel = require('../Model/PokemonModel');

/**
 * Liste des Pokémons
 * 
 * @param {*} req 
 * @param {*} res 
 */
exports.index = async (req, res) => {
    let pokemons = await PokemonModel.findAll();

    res.render('pages/pokemons/index', { 
        title: 'Liste des Pokémons',
        pokemons: pokemons
    });
};

/**
 * Crée un nouveau Pokémon
 * 
 * @param {*} req 
 * @param {*} res 
 */
exports.create = (req, res) => {};

/**
 * Lire un Pokémon spécifique
 * 
 * @param {*} req 
 * @param {*} res 
 */
exports.show = async (req, res) => {
    const pokemonId = req.params.id;
    const pokemon = await PokemonModel.findOne(pokemonId);

    res.render('pages/pokemons/show', { 
        title: 'Détail du Pokémon',

        pokemon: pokemon,

        id    : pokemonId,
        name  : pokemon.name,
        image : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`,
        height: pokemon.height || 'N/A',
        weight: pokemon.weight || 'N/A',
        types : pokemon.types.map(typeInfo => typeInfo.type.name) || []
    });
};

/**
 * Met à jour un Pokémon existant
 * 
 * @param {*} req 
 * @param {*} res 
 */
exports.update = (req, res) => {};

/**
 * Supprime un Pokémon
 * 
 * @param {*} req 
 * @param {*} res 
 */
exports.delete = (req, res) => {};