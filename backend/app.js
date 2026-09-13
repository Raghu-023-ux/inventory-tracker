const express = require('express');
const app = express();
const cors =require('cors')
const dbConnect = require('./config/db')
const userRoute = require('./Routes/userRoute')
const listRoute = require('./Routes/listRoute')


app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));  

app.use(express.json());
app.use((req, res, next) => {
  console.log(`Incoming Request: ${req.method} ${req.url}`);
  next();
});

dbConnect();

app.use('/',userRoute);
app.use('/',listRoute);

app.use((req, res, next) => {
  console.log("Request received");
  next();
});


const PORT = 5000;
app.listen(PORT,()=>{
  console.log(`Server running on http://localhost:${PORT}`)
})
