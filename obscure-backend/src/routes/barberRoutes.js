const express = require('express');
const router = express.Router()
const barberController = require('../controllers/barberController');
const upload = require('../middlewares/multer');


router.get('/', barberController.getBarbers);

router.post('/', upload.single('image'), barberController.createBarber);

router.post("/:id", barberController.getBarberById);

router.put("/:id", upload.single('image'), barberController.updateBarber);

router.delete("/:id", barberController.deleteBarber);

router.get('/distribution/:id', barberController.getDistributionForBarber);

module.exports = router