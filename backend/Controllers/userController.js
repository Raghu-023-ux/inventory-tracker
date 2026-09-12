const User = require('../model/usermodel')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

const signup = async (req,res) =>{
  try{
    console.log("Received body:", req.body);


    const {userName, email, password} = req.body;
    const hashedPassword = await bcrypt.hash(password,10);

    const newUser = await User.create({
      userName,
      email,
      password: hashedPassword
    })
      
      res.status(201).json({
      message: "Signup successful",
      
      user: {
        _id: newUser._id,
        userName: newUser.userName,
        email: newUser.email,
      }
    });


  }
  catch(error){
    res.status(500).json({
      message : "signup failed",
      error: error.message
    });
  }

}

const signin = async (req,res) =>{
  try{
    const {email,password} = req.body;
    const user = await User.findOne({ email });
      if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }
    
    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: "Invalid password"
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email
      },
      "mysecret",
      {
        expiresIn: "1d"
      }
    );

    res.status(200).json({
      message: "Signin successful",
      token,
      user: {
        _id: user._id,
        userName: user.userName,
        email: user.email,
        role: user.role
      }
    });

  }catch(error){
        res.status(500).json({
      message: "Signin failed",
      error: error.message
    });
  }
};

module.exports = {signup,signin};