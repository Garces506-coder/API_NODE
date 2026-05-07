const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuario.controller.js')
router.post('/', usuarioController.crear);
router.get('/', usuarioController.listar);
module.exports = router;