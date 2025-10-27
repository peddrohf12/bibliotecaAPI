const User = require('../models/User');

exports.createUser = async (req, res) => {
    try {
        const newUser = new User(req.body);
        await newUser.save();
        res.status(201).json(newUser);
    } catch (error) {
        // Erro de duplicação (unique: true)
        if (error.code === 11000) {
            return res.status(400).json({ message: "Usuário com este nome já cadastrado." });
        }
        res.status(500).json({ message: "Erro ao cadastrar usuário.", error: error.message });
    }
};

exports.listUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: "Erro ao listar usuários.", error: error.message });
    }
};