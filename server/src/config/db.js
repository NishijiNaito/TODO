const mongoose = require("mongoose")
const { env } = require("node:process")
const {MONGO_URI} = env
module.exports = ()=>{
    mongoose.connect(MONGO_URI).then(
        ()=>{
            console.log("connect complete")
        }
    )
}