const Doctor = require('../models/Doctor');

exports.getDoctors = async (req, res, next) => {
  try {
    const doctors = await Doctor.find().sort({ name: 1 });
    res.json({ doctors });
  } catch (error) {
    next(error);
  }
};

exports.createDoctor = async (req, res, next) => {
  try {
    const { name, specialty, bio, imageUrl } = req.body;
    if (!name || !specialty) {
      return res.status(400).json({ message: 'Doctor name and specialty are required.' });
    }

    const doctor = await Doctor.create({ name, specialty, bio, imageUrl });
    res.status(201).json({ doctor });
  } catch (error) {
    next(error);
  }
};
