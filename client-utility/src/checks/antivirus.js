// exports.checkAntivirus = async function () {
//   return { status: "Active" };
// };

const { execSync } = require('child_process');

exports.checkAntivirus = async function () {
  try {
    // This PowerShell command lists all registered antivirus products and their status
    const result = execSync('powershell.exe -Command "Get-CimInstance -Namespace \\"root/SecurityCenter2\\" -ClassName AntiVirusProduct | Select-Object -ExpandProperty productState"').toString().trim();

    if (!result) {
      return { status: "Not Found" }; // No antivirus found
    }

    // productState is a bitmask: 397568 (0x61010) etc. We'll use simple logic:
    // See https://www.win.tue.nl/~aeb/linux/ntfs/antivirus.html for full decoding
    // If any value's 0x10 bit is set, the AV is enabled (most common as 397568 or similar).
    const states = result.split(/\r?\n/).map(s => parseInt(s, 10));
    const isActive = states.some(state => (state & 0x10) === 0x10);

    return { status: isActive ? "Active" : "Not Active" };
  } catch (err) {
    return { status: "Unknown" };
  }
};
