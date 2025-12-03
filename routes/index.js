var express = require('express');
var router = express.Router();
const dataService = require('../data/dataService');

/* GET home page. */
router.get('/', function(req, res, next) {
  const categories = Array.from(dataService.findAllPokemonTypes());
  const posts = dataService.findAllPokemons();
  res.render('index', { title: 'PokéDex', posts, categories });
});

router.get('/post/:id', function(req, res, next) {
  const categories = Array.from(dataService.findAllPokemonTypes());
  const post = dataService.findPokemonById(req.params.id);
  if (!post) {
    return res.status(404).send('Pokémon no encontrado');
  }
  res.render('pokemon', { title: post.nombre, post, categories });
});

router.get('/tipo/:tipoName', function(req, res, next) {
  const categories = Array.from(dataService.findAllPokemonTypes());
  const tipoName = req.params.tipoName;
  const pokemons = dataService.findAllPokemonsByType(tipoName);
  res.render('tipo', { title: `Tipo: ${tipoName}`, pokemons, categories, tipoName });
});

module.exports = router;
