const express = require("express")
require("dotenv").config()
const cors = require("cors")
const app = express()

const mongoConnection = require("./src/db/db.connection")
mongoConnection()
const postModel = require("./src/model/post.model")

app.use(express.json())
app.use(cors())
app.get("/", (req, res)=>{
  res.json({
    message: "Server is running successfully..."
  })
})


app.post("/posts", async (req, res)=>{
try {

  // console.log(req.body)

  await postModel.create({
    post: req.body.post
  })

 

} catch (error) {
  res.status(400).json({
    message: error
  })
}


})

app.get("/allpost", async(req, res)=>{
  try {
    
 const allpost  = await postModel.find()

  // console.log(allpost)
// console.log("hello done")

  res.status(200).json(allpost)

  // res.status(200).json({
  //   message: "done"
  // })

  } catch (error) {
    res.status(400).json({
      message: error
    })
  }
})

module.exports = app; //[ for deployment ]

// app.listen(3000, ()=>console.log(`server is running on port ${3000}`))