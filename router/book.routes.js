const {Router} = require("express")
const { getAllBook, addBook, getOneBook, updateBook, deleteBook } = require("../controller/book.controller")

const bookRouter = Router()

bookRouter.get("/get_all_books", getAllBook)
bookRouter.post("/add_book", addBook)
bookRouter.get("/get_one_book/:id", getOneBook)
bookRouter.put("/update_book/:id", updateBook)
bookRouter.delete("/delete_book/:id", deleteBook)


module.exports = bookRouter