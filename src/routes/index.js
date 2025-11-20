const express = require('express');
const multer = require('multer');
const homeController = require('../controllers');
const pdfController = require('../controllers/pdfController');

const router = express.Router();

// Configure Multer for file uploads
const upload = multer({ dest: 'uploads/' });

router.get('/', homeController.home);

// Use multer middleware for this route
router.post('/remove-password', upload.single('file'), pdfController.removePassword);

module.exports = router;

