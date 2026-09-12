const jwt = require('jsonwebtoken')

const authMiddleware=(req,res,next)=>{
  try{
    const authHeader = req.headers.authorization;

    if(!authHeader){
      return res.status(401).json({
        message: "No token provided"
      });
    }
    const token = authHeader.split(" ")[1]

      if (!token) {
      return res.status(401).json({
        message: "Invalid token format"
      });
    }

    const decoded = jwt.verify(token, "mysecret");
    req.user = decoded;
    next();

  }
  catch(error){
    console.error("JWT Verification Failed Details:", error);
      return res.status(401).json({
      message: "Invalid or expired token"
    });
  };
}

module.exports = authMiddleware;
