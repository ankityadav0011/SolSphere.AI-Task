// exports.checkOSUpdate = async function () {
//   return { status: "Current" };
// };


const { execSync } = require('child_process');

// Simple async wrapper for consistency
exports.checkOSUpdate = async function () {
  try {
    
    const result = execSync('powershell.exe -Command "if (Test-Path \\"HKLM:\\\\SOFTWARE\\\\Microsoft\\\\Windows\\\\CurrentVersion\\\\WindowsUpdate\\\\Auto Update\\\\RebootRequired\\") { Write-Output \\"Pending Reboot\\" } else { Write-Output \\"No Reboot Needed\\" }"').toString().trim();

    if (result === "Pending Reboot") {
      return { status: "Pending Reboot" };
    } else {
      
      return { status: "Current" };
    }
  } catch (err) {
    return { status: "Unknown" };
  }
};
