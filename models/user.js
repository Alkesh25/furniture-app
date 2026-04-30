const mongoose = require('mongoose');
const passportLocalMongoose = require('passport-local-mongoose');

const userSchema = new mongoose.Schema({
    isBuyer: {
        type: Boolean,
        required: true
    },
    age: {
        type: Number
    },
    phoneNumber: {
        type: String
    },
    favColor: {
        type: String
    }
});

userSchema.plugin(passportLocalMongoose.default || passportLocalMongoose);

module.exports = mongoose.model('User', userSchema);
