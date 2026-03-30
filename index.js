const express = require('express') ;
const app = express() ;

  require("dotenv").config() ;
  const PORT  = process.env.PORT || 4000

  app.use(express.json()) ;
   
   // connect to the database
  const ConnectWithDB = require("./config/database") ;
  ConnectWithDB() ;
 
  //routes
  const blog = require('./routes/blog') ;
  app.use("/api/v1" , blog) ;



  // default Route
  app.get("/" , (req,res) => {
     res.send(`<h1>This is HomePage </h1>`)
  })

  
 //start server 
 app.listen(PORT, () => {
    console.log(`Server started at ${PORT}`);
});