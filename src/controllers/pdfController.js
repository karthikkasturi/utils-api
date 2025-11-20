exports.removePassword = async (req, res) => {
  const password = req.body.password;
  const filePath = req.file.path;                // multer's temp file path
  const originalName = req.file.originalname;    // original filename

  try {
    const pdfService = require('../services/pdfService');
    const decryptedFile = await pdfService.removePassword(filePath, password);

    // Send the decrypted file with the original uploaded file name
    res.download(decryptedFile, originalName, (err) => {
      const fs = require('fs');
      fs.unlink(filePath, () => {});
      fs.unlink(decryptedFile, () => {});
      if (err) {
        console.error('Error sending decrypted file:', err);
      }
    });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
};

