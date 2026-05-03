const express = require('express');
const upload = require('../middlewares/multer');
const imagesController = require('../controllers/imageController');

const router = express.Router();

// GET all images
router.get('/', imagesController.getAllImages);

// POST single image
router.post('/', upload.single('image'), imagesController.postImage);

// DELETE image
router.delete('/:id', imagesController.deleteImage);

module.exports = router;
