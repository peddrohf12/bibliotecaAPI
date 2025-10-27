const express = require('express');
const router = express.Router();

const userRoutes = require('./user.routes');
const authorRoutes = require('./author.routes');
const bookRoutes = require('./book.routes');
const loanRoutes = require('./loan.routes');

router.use('/users', userRoutes);
router.use('/authors', authorRoutes);
router.use('/books', bookRoutes);
router.use('/loans', loanRoutes);

module.exports = router;