const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    FullName : {
        type: String,
        required: true,
    },
    EmailAddress : {
        type : String,
        required : true,
    },
    PhoneNumber : {
        type : Number,
        required : true,
    },
    Address : {
        type : String,
        required: true,
    },
    Password : {
        type : String,
        required:true,
    }
    

});

module.exports = new mongoose.model('users',userSchema)