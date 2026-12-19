const mongoose = require("mongoose");

const ownerSchema = mongoose.Schema({
    userName:{
        type: String,
        trim: true,
        minLength: 3,
    },
    email: String,
    Password: String,

    product:{
        type: Array,
        default: [],
    },
    picture: String,
    gstno:String,

})
module.exports = mongoose.model("owner",ownerSchema)

