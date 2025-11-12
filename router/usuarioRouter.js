const express = require('express')
const router = express.Router();
const usuarioController = require('../app/controllerUsuarios')

router.get('/', usuarioController.indexusuario);

router.get('/:id', usuarioController.showUsuario);

router.post('/', usuarioController.postUsuario);

router.put('/:id', usuarioController.updateUsuario);

router.delete('/:id', usuarioController.destroyUsuario)

module.exports = router