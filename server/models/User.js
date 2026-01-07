const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    virtualBalance: {
        type: Number,
        default: 10000.00
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('User', userSchema);
