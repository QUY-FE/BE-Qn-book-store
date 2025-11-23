const express = require('express');
const Book = require('./book.modal.js');
const { create, getAllBook, getSingleBook, update, deleteBook } = require('./book.controller');
const verifyAdminToken = require('../middleware/VerifyAdminToken');
const router = express.Router();


// POST create book
router.post("/create-book", verifyAdminToken, create);
// get all book
router.get('/', getAllBook);
// get book with id
router.get('/:id', getSingleBook);
// update book
router.put('/edit/:id',verifyAdminToken, update)
// delete book
router.delete('/:id', verifyAdminToken, deleteBook)
module.exports = router;