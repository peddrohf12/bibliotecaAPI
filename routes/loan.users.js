const express = require('express');
const router = express.Router();
const LoanController = require('../controllers/LoanController');

router.post('/', LoanController.createLoan); // POST /loans

module.exports = router;