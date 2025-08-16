const os = require('os');
const axios = require('axios');
const { checkDiskEncryption } = require('./checks/diskEncryption');
const { checkOSUpdate } = require('./checks/osUpdate');
const { checkAntivirus } = require('./checks/antivirus');
const { checkSleepSettings } = require('./checks/sleepSettings');
const config = require('./config/config.json');

async function collectSystemInfo() {
  try {
    return {
      machineId: os.hostname(),
      diskEncryption: await checkDiskEncryption(),
      osUpdate: await checkOSUpdate(),
      antivirus: await checkAntivirus(),
      sleepSettings: await checkSleepSettings(),
      timestamp: new Date().toISOString()
    };
  } catch (err) {
    console.error('Failed to collect system info:', err);
    return null; // Return null if collection fails
  }
}

let lastData = null;

async function reportIfChanged(newData) {
  if (!newData) {
    console.log('Skipping report due to failed data collection.');
    return;
  }

  try {
    if (!lastData || JSON.stringify(newData) !== JSON.stringify(lastData)) {
      await axios.post(config.apiEndpoint, newData);
      console.log('Reported new data to backend:', newData);
      lastData = newData;
    } else {
      console.log('No changes detected, not reporting.');
    }
  } catch (err) {
    console.error('Failed to send data to backend:', err.message || err);
  }
}

console.log('Client utility started. Monitoring system info...');

async function daemonLoop() {
  setInterval(async () => {
    try {
      const data = await collectSystemInfo();
      console.log(`[${new Date().toLocaleString()}] Checked system info.`);
      await reportIfChanged(data);
    } catch (err) {
      console.error('Error in monitoring loop:', err);
    }
  }, config.intervalMinutes * 60 * 1000);
}

daemonLoop();
