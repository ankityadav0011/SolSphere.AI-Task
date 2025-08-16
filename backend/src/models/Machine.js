const mongoose = require('mongoose');
const MachineSchema = new mongoose.Schema({
  machineId: String,
  diskEncryption: Boolean,
  osUpdate: Object,
  antivirus: Object,
  sleepSettings: Object,
  timestamp: Date
});
module.exports = mongoose.model('Machine', MachineSchema);
