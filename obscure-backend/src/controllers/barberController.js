const Barber = require('../models/Barber');
const {updateBarberTopServices} = require('../helpers/top3Services');
const {getDistributionForBarber} = require('../helpers/barberStats');

// GET /barbers – listează toți frizerii

exports.getBarbers = async (req, res) => {
  try {
    let barbers = await Barber.find().select('-password');
  

    // Mapăm fiecare barber pentru a adăuga proprietatea imageUrl (dacă există imagine)
    barbers = barbers.map(barber => {
      if (barber.image && barber.image.data) {
        // Asigură-te că barber.image.data este un Buffer
        const bufferData = Buffer.isBuffer(barber.image.data)
          ? barber.image.data
          : Buffer.from(barber.image.data);
        barber = barber.toObject(); // dacă e un document Mongoose, pentru a-l transforma în plain object
        barber.imageUrl = `data:${barber.image.contentType};base64,${bufferData.toString('base64')}`;
      }
      return barber;
    });

    barbers = await Promise.all(
      barbers.map(async (barber) => {
        await updateBarberTopServices(barber._id);
        const updatedBarber = await Barber.findById(barber._id).select('-password').lean();
        // Actualizăm obiectul barber cu datele noi
        barber = { ...barber, ...updatedBarber };
        return barber;
      })
    );


    res.json(barbers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Eroare la getBarbers' });
  }
};



// GET /barbers/:id – detalii frizer + (opțional) programări
exports.getBarberById = async (req, res) => {
  try {
    const barber = await Barber.findById(req.params.id);
    if (!barber) {
      return res.status(404).json({ message: 'Frizer inexistent' });
    }
    res.json(barber);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Eroare la getBarberById' });
  }
};


exports.createBarber = async (req, res) => {
  try {
    const { name, phone, email, password, managementRole } = req.body;

    // Validare simplă
    if (!name || !phone || !email || !password || !managementRole) {
      return res.status(400).json({ message: 'Toate câmpurile sunt obligatorii.' });
    }

    // Verifică dacă emailul există deja
    const existingBarber = await Barber.findOne({ email });
    if (existingBarber) {
      return res.status(409).json({ message: 'Emailul este deja folosit.' });
    }

    // Creăm noul frizer
    const newBarber = new Barber({
      name,
      phone,
      email,
      password, // parola se va cripta automat în .pre('save')
      managementRole
    });

    // Adăugăm imaginea dacă a fost trimisă
    if (req.file) {
      newBarber.image = {
        data: req.file.buffer,
        contentType: req.file.mimetype
      };
    }

    await newBarber.save();

    res.status(201).json({ message: 'Frizer creat cu succes!', barber: newBarber });
  } catch (err) {
    console.error('Eroare la createBarber:', err);
    res.status(500).json({ message: 'Eroare la crearea frizerului.' });
  }
};




exports.updateBarber = async (req, res) => {
  try {
    const barberId = req.params.id;
    const barber = await Barber.findById(barberId);
    if (!barber) {
      return res.status(404).json({ message: 'Frizer inexistent' });
    }

    // Actualizăm datele de profil
    const { name, email, phone, currentPassword, newPassword, confirmPassword } = req.body;

    if (name) barber.name = name;
    if (email) {
      const existingEmail = await Barber.findOne({ email, _id: { $ne: barberId } });
      if (existingEmail) {
        return res.status(400).json({ message: 'Emailul este deja folosit de alt frizer.' });
      }
      barber.email = email;
    }
    if (phone) barber.phone = phone;

    // Dacă se trimite imagine
    if (req.file) {
      barber.image = {
        data: req.file.buffer,
        contentType: req.file.mimetype
      };
    }

    // 🔐 Schimbare parolă
    if (currentPassword || newPassword || confirmPassword) {
      if (!currentPassword || !newPassword || !confirmPassword) {
        return res.status(400).json({ message: 'Toate câmpurile parolei sunt necesare pentru schimbare.' });
      }

      const isMatch = await bcrypt.compare(currentPassword, barber.password);
      if (!isMatch) {
        return res.status(401).json({ message: 'Parola curentă este greșită.' });
      }

      if (newPassword !== confirmPassword) {
        return res.status(400).json({ message: 'Noua parolă și confirmarea nu coincid.' });
      }

      // Hash-uim noua parolă
      const salt = await bcrypt.genSalt(10);
      barber.password = await bcrypt.hash(newPassword, salt);
    }

    const updatedBarber = await barber.save();

    // Adăugăm imaginea base64 dacă există
    if (updatedBarber.image?.data) {
      const buffer = Buffer.isBuffer(updatedBarber.image.data)
        ? updatedBarber.image.data
        : Buffer.from(updatedBarber.image.data);
      updatedBarber.imageUrl = `data:${updatedBarber.image.contentType};base64,${buffer.toString('base64')}`;
    }

    // Nu trimitem parola înapoi
    updatedBarber.password = undefined;
    console.log('Updated Barber:', updatedBarber);

    res.json(updatedBarber);
  } catch (err) {
    console.error('updateBarber error:', err);
    res.status(500).json({ message: 'Eroare la updateBarber' });
  }
};


// DELETE /barbers/:id – șterge un frizer
exports.deleteBarber = async (req, res) => {
  try {
    const deletedBarber = await Barber.findByIdAndDelete(req.params.id);
    if (!deletedBarber) {
      return res.status(404).json({ message: 'Frizer inexistent' });
    }
    res.json({ message: 'Frizer șters cu succes' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Eroare la deleteBarber' });
  }
};


exports.getDistributionForBarber = async (req, res) => {
  try {
    const { period } = req.query; 
    const barberId = req.params;
    const distribution = await getDistributionForBarber(barberId, period);
    res.json(distribution);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Eroare la getDistributionForBarber' });
  }
}
