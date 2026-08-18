const listItem = (req,res) =>{

  console.log('list data received')
  console.log(req.body)

  res.status(201).json({ 
  message: "list tems successful come ",
  item: req.body
  });
};

module.exports = {listItem};