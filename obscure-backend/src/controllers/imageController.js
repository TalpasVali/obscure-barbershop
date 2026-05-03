const Image = require('../models/Image');
const mongoose = require('mongoose');

// Get all images, with populated barber and service, and image as Base64 data URI
exports.getAllImages = async (req, res) => {
  try {
    const images = await Image.find();

    const result = images.map(img => ({
      id:           img._id,
      barber:       img.barber,
      service:      img.service,
      tags:         img.tags,
      url:  `data:${img.image.contentType};base64,${img.image.data.toString('base64')}`
    }));

    res.status(200).json(result);
  } catch (err) {
    console.error('Error fetching images:', err);
    res.status(500).json({ message: 'Eroare la încărcarea imaginilor.', error: err });
  }
};

// Post image (single upload)
exports.postImage = async (req, res) => {
  try {
    const { barber, service, tags } = req.body;
    if (!req.file || !barber || !service || !tags) {
      return res.status(400).json({ message: 'Barber, service, tags și fișierul de imagine sunt obligatorii.' });
    }

    if (!mongoose.Types.ObjectId.isValid(barber) ||
        !mongoose.Types.ObjectId.isValid(service)) {
      return res.status(400).json({ message: 'ID-uri invalide pentru barber sau service.' });
    }

    const imgDoc = new Image({
      image: {
        data:        req.file.buffer,
        contentType: req.file.mimetype
      },
      barber,
      service,
      tags
    });

    const saved = await imgDoc.save();
    res.status(201).json({
      message: 'Imagine încărcată cu succes!',
      imageId: saved._id
    });
  } catch (err) {
    console.error('Error uploading image:', err);
    res.status(500).json({ message: 'Eroare la încărcarea imaginii.', error: err });
  }
};

// Delete image by ID
exports.deleteImage = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'ID imagine invalid.' });
    }

    const img = await Image.findById(id);
    if (!img) {
      return res.status(404).json({ message: 'Imaginea nu a fost găsită.' });
    }

    await img.deleteOne();
    res.status(200).json({ message: 'Imagine ștearsă cu succes.' });
  } catch (err) {
    console.error('Error deleting image:', err);
    res.status(500).json({ message: 'Eroare la ștergerea imaginii.', error: err });
  }
};
