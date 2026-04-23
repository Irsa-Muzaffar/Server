const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        default: ''
    },
    age:{
        type:Number,
        required:true,
    
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
   courses: {
      type : String,
      required: true,
    },
      departments: {
      type : String,
      required: true,
    },
      skils: {
      type : String,
      required: true,
    },
      marks: {
      type : Number,
      required: true,
    },
      rollNmber: {
      type : Number,
      required: true,
    },
});

module.exports = mongoose.model('Item', itemSchema);
