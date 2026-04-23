
const data = require('../models/authModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

exports.registerData = async (req, res) => {
    try {
        const { FirstName, LastName, Email, password, } = req.body;

        if (!password) {
            return res.status(400).json({ masssege: "password is required" })
        }


        if (!Email) {
            return res.status(400).json({ masssege: "Email is required" })
        }

        const existingUser = await data.findOne({ Email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }


        const hashedPassword = await bcrypt.hash(password, 10);



        const newData = new data({
            FirstName,
            LastName,
            Email,
            password: hashedPassword,
        })

        const dataSave = await newData.save();

        res.status(201).json({
            masssege: "sign in successfully",
            data: dataSave
        })


    } catch (error) {

        res.status(500).json({
            message: "Error creating item",
            error: error.message
        });

    }
}


exports.loginUser = async (req, res) => {
    try {
        const { Email, password } = req.body;

        const user = await data.findOne({ Email });
        if (!user) {
            return res.status(400).json({ message: "Invalid Email or password" });
        }


        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid Email or passwordddddddd" });
        }


        const token = jwt.sign({ id: user._id, Email: user.email }, "your_secret_key", { expiresIn: "1d" })

        res.json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                FirstName: user.FirstName,
                Email: user.email,
               
            }
        });


    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}