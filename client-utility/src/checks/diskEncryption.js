// exports.checkDiskEncryption = async function () {
//   // Placeholder logic: always returns true
//   return true;
// };

const { execSync } = require('child_process');

exports.checkDiskEncryption = async function () {
  try {
    // This command checks the BitLocker status of the C: drive.
    const result = execSync('powershell.exe -Command "Get-BitLockerVolume -MountPoint C: | Select-Object -ExpandProperty ProtectionStatus"').toString().trim();

    // ProtectionStatus: 1 means ON, 0 is OFF, 2 is suspended.
    if (result === '1') {
      return true; // Encrypted
    } else {
      return false; // Not encrypted
    }
  } catch (err) {
    // If command fails, return false or handle as you wish
    return false;
  }
};
