const mongoose = require("mongoose")

const postSchema = new mongoose.Schema({
  post: String
})

const postModel = mongoose.model("myPost", postSchema)

module.exports = postModel;