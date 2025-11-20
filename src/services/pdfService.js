const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');

exports.removePassword = (inputFilePath, password) => {
  return new Promise((resolve, reject) => {
    if (!password) {
      // If no password, just return original file or handle differently
      return resolve(inputFilePath);
    }

    const outputFilePath = path.join(
      path.dirname(inputFilePath),
      `decrypted_${path.basename(inputFilePath)}`
    );

    // Command to decrypt PDF using qpdf
    const cmd = `qpdf --password='${password}' --decrypt "${inputFilePath}" "${outputFilePath}"`;

    exec(cmd, (error, stdout, stderr) => {
      if (error) {
        return reject(new Error(`Failed to decrypt PDF: ${stderr || error.message}`));
      }
      // Optionally, delete original file here if no longer needed
      // fs.unlinkSync(inputFilePath);
      resolve(outputFilePath);
    });
  });
};

