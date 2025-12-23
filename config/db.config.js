const mongoose = require('mongoose');

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URL)
            .then(() => console.log("MongoDB connected successfully"))
        .catch ((error) => console.log(error))
    } catch (error) {
        console.log(error.message);
    }
}

module.exports = connectDB;