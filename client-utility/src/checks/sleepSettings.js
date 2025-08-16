const { execSync } = require('child_process');

exports.checkSleepSettings = async function () {
  try {
    const guidResult = execSync('powercfg /getactivescheme').toString();
    console.log('GUID RESULT:', guidResult);

    // Robust: find the GUID regardless of curly braces or extra text
    const guidMatch = guidResult.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
    const guid = guidMatch ? guidMatch[0] : null;

    if (!guid) {
      console.error('Could not get power plan GUID');
      return { sleepTimeoutOnBattery: null, sleepTimeoutPluggedIn: null };
    }

    const result = execSync(`powercfg /query ${guid} SUB_SLEEP STANDBYIDLE`).toString();

    const acMatch = result.match(/Current AC Power Setting Index:\s*0x([0-9a-f]+)/i);
    const dcMatch = result.match(/Current DC Power Setting Index:\s*0x([0-9a-f]+)/i);

    const sleepTimeoutPluggedIn = acMatch ? parseInt(acMatch[1], 16) / 60 : null;
    const sleepTimeoutOnBattery = dcMatch ? parseInt(dcMatch[1], 16) / 60 : null;

    return { sleepTimeoutOnBattery, sleepTimeoutPluggedIn };
  } catch (err) {
    console.error('Failed to read sleep timeout:', err);
    return { sleepTimeoutOnBattery: null, sleepTimeoutPluggedIn: null };
  } 
};
