const mongoose = require("mongoose");
mongoose
.connect("mongodb://localhost:27017/Scatch")
.then(function(){
    console.log("mongoose connected successfully")
})
.catch(function(err){
    console.log(err.message)
})
module.exports = mongoose.connection;