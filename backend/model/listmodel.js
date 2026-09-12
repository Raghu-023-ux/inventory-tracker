const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema({

  email: {
    type: String,
    required: [true, "User email is required"],
    lowercase: true,
    trim:true
  },

  Date: {
    type: Date,
    required: [true, "Date is required"],
  },

  itemName: {
    type: String,
    required: [true, "Item name is required"]
  },

  price: {
    type: Number,
    required: [true, "Price is required"],
    min: [1, "Price must be greater than 0"]
  },

  expiry: {
    type: Date,
    required: [true, "Date is required"],
  },

  quantity: {
    type: Number,
    min: [0, "Quantity cannot be below 0"],
    default: 0
  },

});

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;