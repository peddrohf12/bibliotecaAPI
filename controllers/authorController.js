const Author = require('./models/Author');

exports.createAuthor = async (req, res) => {
    try {
        const newAuthor = new Author(req.body);
        await newAuthor.save();
        res.status(201).json(newAuthor);
    } catch (error) {
       
        if (error.code === 11000) {
            return res.status(400).json({ message: "Autor com este nome já cadastrado." });
        }
        res.status(500).json({ message: "Erro ao cadastrar autor.", error: error.message });
    }
};

exports.listAuthors = async (req, res) => {
    try {
        const authors = await Author.find();
        res.status(200).json(authors);
    } catch (error) {
        res.status(500).json({ message: "Erro ao listar autores.", error: error.message });
    }
};