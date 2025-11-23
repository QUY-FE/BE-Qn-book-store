const Book = require("./book.modal.js");

const create = async (req,res) => {
    try {
        const newBook = await Book({...req.body});
        await newBook.save();
        res.status(200).send({message: "book posted successfully :D", book: newBook});
    } catch (error) {
        console.error('error creating book',error);
        res.status(500).send({message: "failed to create book", error});

    }
}
const getAllBook = async (req,res) => {
    try {
        const books = await Book.find()
        res.status(200).send(books)
    } catch (error) {
        console.error('error fetching book',error);
        res.status(500).send({message: "failed to fetching book", error});
    }
}
const getSingleBook = async (req,res) => {
    try {
        const {id} = req.params;
        const book = await Book.findById(id)
        if(!book) {
            res.status(404).send({message: "book not found :(("})
        }
        res.status(200).send(book)
    } catch (error) {
        console.error('error to fetching book',error);
        res.status(500).send({message: "failed to fetching book", error});
    }
}
const update = async (req,res) => {
    try {
        const {id} = req.params;
        const updateBook = await Book.findByIdAndUpdate(id, req.body, {new: true})
        if(!updateBook) {
            res.status(404).send({message: "book not found :(("})
        }
        res.status(200).send({
            message: "book updated successfully :D",
            book: updateBook
        })

    } catch (error) {
        console.error('error to updating a book',error);
        res.status(500).send({message: "failed to updating a book", error});
    }
}

const deleteBook = async(req,res) => {
    try {
        const  {id} = req.params;
        const deletedBook = await Book.findByIdAndDelete(id);
        if(!deletedBook) {
            res.status(404).send({message: "book not found :(("})
        }
        res.status(200).send({
            message: "book deleted successfully :D",
            book: deletedBook
        })
    } catch (error) {
        console.error('error to delete a book',error);
        res.status(500).send({message: "failed to delete a book", error});
    }
}

module.exports = {
    create,getAllBook,getSingleBook,update,deleteBook
};