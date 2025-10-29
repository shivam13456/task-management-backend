const mongoDB = require('mongoose')

const connectDB = async () => {
    try {
        await mongoDB.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        })

        console.log('Mongo DB connected Successfully')
    }
    catch(error) {
        console.log("Error while connecting mongo db server:", error.message)
    }
}

module.exports = connectDB