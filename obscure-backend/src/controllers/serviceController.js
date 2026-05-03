// src/controllers/serviceController.js
const Service = require('../models/Service');

// GET /services – listează toate serviciile
exports.getServices = async (req, res) => {
  try {
    const services = await Service.find();
    res.json(services);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Eroare la getServices' });
  }
};

// GET /services/:id – obține un serviciu după ID
exports.getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    console.log(service);
    if (!service) {
      return res.status(404).json({ message: 'Serviciu inexistent' });
    }
    res.json(service);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Eroare la getServiceById' });
  }
};

// POST /services – creează un serviciu nou
exports.createService = async (req, res) => {
  try {
    const { name, duration, price, description, type } = req.body;
    const newService = new Service({ name, duration, price, description, type });
    await newService.save();
    res.status(201).json(newService);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Eroare la createService' });
  }
};

// PUT /services/:id – actualizează un serviciu
exports.updateService = async (req, res) => {
  try {
    const updatedService = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedService) {
      return res.status(404).json({ message: 'Serviciu inexistent' });
    }
    res.json(updatedService);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Eroare la updateService' });
  }
};

// DELETE /services/:id – șterge un serviciu
exports.deleteService = async (req, res) => {
  try {
    const deletedService = await Service.findByIdAndDelete(req.params.id);
    if (!deletedService) {
      return res.status(404).json({ message: 'Serviciu inexistent' });
    }
    res.json({ message: 'Serviciu șters cu succes' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Eroare la deleteService' });
  }
};
