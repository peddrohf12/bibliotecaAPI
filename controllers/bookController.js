const Book = require('./models/Book');

exports.createBook = async (req, res) => {
    try {
    
        const newBook = new Book(req.body);
        await newBook.save();
    
        const populatedBook = await Book.findById(newBook._id).populate('author', 'name'); 
        res.status(201).json(populatedBook);
    } catch (error) {
    
        res.status(500).json({ message: "Erro ao cadastrar livro.", error: error.message });
    }
};

exports.listBooks = async (req, res) => {
    try {
      
        const books = await Book.find().populate('author', 'name'); 
        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({ message: "Erro ao listar livros.", error: error.message });
    }
};