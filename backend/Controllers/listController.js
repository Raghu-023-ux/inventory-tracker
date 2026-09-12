const Listing = require('../model/listmodel');

const getListing = async (req, res) => {
  try {

    const userEmail = req.user?.email;
    if(!userEmail){
      return res.status(401).json({ message: "Unauthorized: No email found" });
    }

    const gListing = await Listing.find({email: userEmail});
    res.status(200).json(gListing);

  } catch (error) {
    console.error("FULL ERROR:", error);
    res.status(500).json({
      message: "Failed to get listing",
      error: error.message
    });
  }
};

const createListing = async (req, res) => {
  try {
    const userEmail = req.user?.email;
    if(!userEmail){
      return res.status(401).json({ message: "Unauthorized: No email found" });
    }

    const newListing = await Listing.create({
      ...req.body,
      email: userEmail
    });

    res.status(201).json(newListing);

  } catch (error) {

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Invalid listing data",
        error: error.message
      });
    }

    res.status(500).json({
      message: "Failed to create listing",
      error: error.message
    });
  }
};


module.exports = {getListing,
  createListing
};