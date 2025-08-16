const Machine = require('../models/Machine');

exports.reportStatus = async (req, res) => {
  try {
    console.log('Received report:', req.body);

    const { machineId, diskEncryption, osUpdate, antivirus, sleepSettings, timestamp } = req.body;

    if (!machineId) {
      return res.status(400).json({ error: 'machineId is required' });
    }

    const newEntry = await Machine.findOneAndUpdate(
      { machineId },
      { diskEncryption, osUpdate, antivirus, sleepSettings, timestamp },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    console.log(`Stored/Updated machine data for: ${machineId}`);

    res.status(200).json(newEntry);
  } catch (err) {
    console.error('Error saving machine data:', err);
    res.status(500).json({ error: err.message });
  }
};

exports.listMachines = async (req, res) => {
  try {
    const machines = await Machine.find({});
    console.log(`Fetched ${machines.length} machines`);
    res.status(200).json(machines);
  } catch (err) {
    console.error('Error fetching machines:', err);
    res.status(500).json({ error: err.message });
  }
};
