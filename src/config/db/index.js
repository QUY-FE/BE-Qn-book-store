const mongoose  = require("mongoose");

async function connect() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connect database is successfully :DD')
    } catch (error) {
        console.error(error,'Connect database is failed :((')
    }
}

module.exports = {connect};