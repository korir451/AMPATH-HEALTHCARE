const Appointment = require('../models/Appointment');

exports.createAppointment = async (req, res, next) => {
  try {
    const { patientName, patientEmail, service, dateTime } = req.body;
    if (!patientName || !patientEmail || !service || !dateTime) {
      return res.status(400).json({ message: 'All fields are required to book an appointment.' });
    }

    const appointment = await Appointment.create({
      patientName,
      patientEmail,
      service,
      dateTime,
    });

    res.status(201).json({ message: 'Appointment request submitted.', appointment });
  } catch (error) {
    next(error);
  }
};

exports.getAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    res.json({ appointments });
  } catch (error) {
    next(error);
  }
};
