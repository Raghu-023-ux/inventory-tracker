const signup = (req,res) =>{

  console.log('user data recieived');
  console.log(req.body);
  const { userName } = req.body;

  res.status(201).json({ 
  message: "Signup successful",
  user: req.body,
  userName: userName,
  });

}

module.exports = {signup};