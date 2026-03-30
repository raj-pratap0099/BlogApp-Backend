const mongoose = require('mongoose') ;

require("dotenv").config() ;

const ConnectWithDB = () =>{
  mongoose.connect(process.env.DATABASE_URL)
  .then(() => {
    console.log(' DB ka Connection Successful');
  })
  .catch((error) => {
    console.log('Issue in DB connection');
    console.error(error.message) ;
    process.exit(1) ;
  });
}

// backed me ese exports hota hai
module.exports = ConnectWithDB ;
