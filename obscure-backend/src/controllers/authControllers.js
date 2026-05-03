const { updateBarberStats } = require('../helpers/barberStats');
const { updateUserPreferences } = require('../helpers/userPreferences');
const Barber = require('../models/Barber');
const User = require('../models/User');
const jwt = require('jsonwebtoken');




exports.updateUser = async (req, res) => {
  try {
    const userId = req.params.id;


    let user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: 'Utilizator inexistent.' });
    }


    const { name, email, phone } = req.body;
    if (name) user.name = name;
    if (email) user.email = email;
    if (phone) user.phone = phone;

    await user.save();

    res.status(200).json({ message: 'Profil actualizat cu succes' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Eroare de server' });
  }
};


exports.profile = async (req, res) => {
  try {

    const userId = req.user.userId;


    let user = await User.findById(userId).select('-password');
    if (!user) {
      user = await Barber.findById(userId).select('-password');
      if (user.image && user.image.data) {

        const bufferData = Buffer.isBuffer(user.image.data)
          ? user.image.data
          : Buffer.from(user.image.data);
        user = user.toObject();
        user.imageUrl = `data:${user.image.contentType};base64,${bufferData.toString('base64')}`;
      }
    }
    if (!user) {
      return res.status(404).json({ message: 'Utilizator inexistent.' });
    }


    if (user.role === 'client' || user.role === 'admin') {
      await updateUserPreferences(userId);
    }
    else {
      await updateBarberStats(userId);
    }


    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Eroare de server' });
  }
};




exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Eroare de server' });
  }
}



exports.register = async (req, res) => {
  try {
    const { email, password, role, phone, username } = req.body;


    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Utilizatorul există deja' });
    }


    if (role === 'admin') {
      const adminExists = await User.findOne({ role: 'admin' });
      if (adminExists) {
        return res.status(400).json({ message: 'Un cont admin există deja' });
      }
    }


    const newUser = new User({
      email,
      password,
      phone,
      username,
      role: role || 'client'
    });

    const responseUser = {
      id: newUser.id,
      email: newUser.email,
      role: newUser.role,
      username: newUser.username,
      phone: newUser.phone
    }

    const token = jwt.sign(
      { userId: newUser._id, role: newUser.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    );


    await newUser.save();

    res.status(201).json({ message: 'Utilizator înregistrat cu succes', user: responseUser, token });
  } catch (err) {
    res.status(500).json({ message: 'Eroare de server' });
  }
};


exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    let user;

    let isMatch;


    user = await User.findOne({ email });

    if (!user) {
      user = await Barber.findOne({ email });
    }

    if (!user) {
      return res.status(400).json({ message: 'Utilizatorul nu există' });
    }

    isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(400).json({ message: 'Date de autentificare invalide' });
    }



    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    )

    res.status(200).json({ message: 'Autentificare reușită', user: user, token: token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Eroare de server' });
  }
};


exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: 'ID invalid' });
    }

    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({ message: 'Utilizator inexistent' });
    }

    res.status(200).json({ message: `Utilizatorul ${user.name} a fost șters cu succes.` });
  } catch (err) {
    console.error('[deleteUser error]', err);
    res.status(500).json({ message: 'Eroare internă a serverului' });
  }
};


exports.addUser = async (req, res) => {
  try {
    const { email, password, role, phone, name } = req.body;
    const user = new User({ email, password, role, phone, name });
    await user.save();
    res.status(201).json({ message: 'Utilizator adaugat cu succes' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Eroare la adaugarea utilizatorului' });
  }
};


exports.logout = (req, res) => {
  return res.json({ message: 'Logout successful' });
}
