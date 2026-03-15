const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
   longUrl: {
      type: String,
      required: true
   },
   shortCode: {
      type: String,
      unique: true,
      required: true
   },
   clickCount: {
      type: Number,
      required: true
   },
   expiresAt: {
      type: Date,
      default: null 
   },
   isDeleted: { 
      type: Boolean,
      default: false 
   }
},{ timestamps: true });

const Url = mongoose.model('Url', urlSchema);

module.exports = Url;
