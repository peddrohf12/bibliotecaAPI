const express = require('express');
const router = express.Router();
const AuthorController = require('../controllers/AuthorController');

router.post('/', AuthorController.createAuthor); 
router.get('/', AuthorController.listAuthors);   

module.exports = router;