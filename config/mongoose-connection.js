const mongoose = require("mongoose");

const config =require("config")

const dbgr = require('debug')("development:mongoose");

mongoose
.connect(`${config.get("MONGODB_URI")}/Scatch`)

.then(function(){
    dbgr("mongoose connected successfully")
})

.catch(function(err){
    dbgr(err.message)
})

module.exports = mongoose.connection;