// Importe le router d'Express
const express = require('express');
const router = express.Router();

// Import des contrôleurs
// --

const HomepageController = require('../src/Controller/HomepageController');
const AboutController = require('../src/Controller/AboutController');
const ContactController = require('../src/Controller/ContactController');
const PokemonController = require('../src/Controller/PokemonController');


// Définition des routes
// --

// Route pour la page d'accueil
router.get('/', HomepageController.index);

// Route pour la page "À propos"
router.get('/about', AboutController.index);

// Route pour la page "Contact"
router.get('/contact',ContactController.index);



// Routes pour les Pokémons
// --

// Syntaxe des routes RESTful pour les Pokémons
// 
// /pokemons                // Liste des Pokémons
// /pokemons/new            // Crée un nouveau Pokémon
// /pokemons/:id            // Affiche un Pokémon spécifique
// /pokemons/:id/edit       // Modifie un Pokémon existant
// /pokemons/:id/delete     // Supprime un Pokémon

// Syntaxe alternative des routes pour les Pokémons
// 
// /pokemons                // Liste des Pokémons
// /pokemon                 // Crée un nouveau Pokémon
// /pokemon/:id            // Affiche un Pokémon spécifique
// /pokemon/:id/edit       // Modifie un Pokémon existant
// /pokemon/:id/delete     // Supprime un Pokémon


// Route pour afficher la liste des Pokémons
router.get('/pokemons', PokemonController.index);


// Route pour créer un nouveau Pokémon
router.get('/pokemon/new', PokemonController.create);
router.post('/pokemon/new', PokemonController.create);

// Route pour afficher un Pokémon spécifique
router.get('/pokemon/:id', PokemonController.show);




// Route pour mettre à jour un Pokémon existant
router.get('/pokemon/:id/edit', PokemonController.update);
router.post('/pokemon/:id/edit', PokemonController.update);

// Route pour supprimer un Pokémon
router.get('/pokemon/:id/delete', PokemonController.delete);
router.post('/pokemon/:id/delete', PokemonController.delete);
    
router.use((req, res) => {
  res.status(404).render('errors/err_404');
});

module.exports = router;