// controllers/itemController.js
const Item = require('../models/itemModel');
exports.createItem = async (req, res) => {
    try {
        const { name, description, age, courses, departments, skils, marks, rollNmber } = req.body;

        if (!courses) {
            return res.status(400).json({ message: "courses is required" });
        }

        const newItem = new Item({
            name,
            description: description || '',
            age,
            courses,
            departments,
            skils,
            marks,
            rollNmber,
        });

        const savedItem = await newItem.save();

        res.status(201).json({
            message: "Item created successfully",
            data: savedItem
        });
    } catch (error) {
        res.status(500).json({
            message: "Error creating item",
            error: error.message
        });
    }
};




exports.deleteItem = async (req, res) => {
    try {
        const { id } = req.params;

        console.log("Deleting ID:", id);

        const item = await Item.findByIdAndDelete(id);

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        res.status(201).json({
            message: "Item deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting item",
            error: error.message
        });
    }
};



exports.updateItems = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;
        console.log("Updating ID:", id);

        const item = await Item.findByIdAndUpdate(
            id,
            data,
            { new: true }
        );

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Item not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Item updated successfully",
            data: item
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error updating item",
            error: error.message
        });
    }
};


exports.selectItems = async (req, res) => {
    try {
        const items = await Item.find();

        res.status(200).json({
            success: true,
            data: items,
        });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};