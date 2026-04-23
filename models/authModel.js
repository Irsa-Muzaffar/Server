const mongoose = require('mongoose');

const dataSchema = new mongoose.Schema({
    FirstName: {
        type: String,
        required: true,
        trim: true
    },
    LastName: {
        type: String,
        required: true,
        trim: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    },

    Email: {
        type: String,
        required: true,
    },
  password: {
    type: String,
    required: true
},
});

module.exports = mongoose.model('data', dataSchema);
