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


const deleteListing = async (req,res)=>{
  try{
    const id = req.body.id;
    console.log(id)

    const listing = await Listing.findById(id);
    if (!listing) {
      return res.status(404).json({
        message: "Listing not found"
      });
    }
    if (listing.email !== req.user.email) {
      return res.status(403).json({
        message: "You cannot delete this listing"
      });
    }

    await Listing.findByIdAndDelete(id);
      res.status(200).json({
      message: "Listing deleted successfully"
    });

  }catch(error){
      res.status(500).json({
      message: "Failed to delete listing",
      error: error.message
    });
  }
}

const updateListing = async (req,res)=>{
  try{
    const id = req.body.id;
    const listing = await Listing.findById(id);

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found"
      });
    }

    if (listing.email !== req.user.email) {
      return res.status(403).json({
        message: "You cannot update this listing"
      });
    }
    const updatedListing = await Listing.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );
    res.status(200).json(updatedListing)
  }
  catch(error){
        if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Invalid listing data",
        error: error.message
      });
    }

    res.status(500).json({
      message: "Failed to update listing",
      error: error.message
    });
  }
}

const purchaseListing = async (req, res) => {
  try {
    const id = req.body.id;

    const listing = await Listing.findById(id);
    if (!listing) {
      return res.status(404).json({
        message: "Listing not found"
      });
    }

    if (listing.quantity <= 0) {
      return res.status(400).json({ message: "item out of stock" });
    }

    const purchasedListing = await Listing.findByIdAndUpdate(
      id,
      { $inc: { quantity: -1 } },
      { new: true }
    );
    res.status(200).json(purchasedListing);
  } catch (error) {
    console.error("Backend Error Details:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};  



module.exports = {getListing,
  createListing,
  deleteListing,
  updateListing,
  purchaseListing
};