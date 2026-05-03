const express = require('express');
const router = express.Router();
const authController = require('../controllers/authControllers');
const { verifyToken } = require('../middlewares/verifyToken');


// Ruta pentru înregistrare
router.post('/register', authController.register);

// Ruta pentru login
router.post('/login', authController.login);

// Ruta pentru profil
router.get('/profile', verifyToken, authController.profile);

// Ruta pentru logout
router.post('/logout', authController.logout);

// Ruta pentru users
router.get('/users', authController.getUsers);

// Ruta pentru add user
router.post('/user', authController.addUser);

// Ruta pentru delete user
router.delete('/user/:id', authController.deleteUser);

// Ruta pentru update user
router.put('/user/:id', authController.updateUser);

module.exports = router;
