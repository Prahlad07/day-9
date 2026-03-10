const express = require("express")
const cors = require("cors")
const app = express()

app.use(cors())
app.use(express.json())
app.use(express.static("./public"))
const noteModel = require("./models/note.model")
const path = require("path")

// PATCH /api/notes {to create note data and store it in database}
app.post("/api/notes", async (req,res)=>{
    const {title,description} = req.body

    const notes = await noteModel.create({
        title , description
    })

    res.status(201).json({
        message: "note created successfully",
        notes
    })
})
// GET /api/notes {To fetch note data}
app.get("/api/notes",async(req,res)=>{
   const notes  = await noteModel.find()

   res.status(200).json({
    message:"notes fetched succesfully",
    notes
   })
})
// delet /api/notes {To delet note data}
app.delete("/api/notes/:id",async (req,res)=>{
    let id = req.params.id
      await noteModel.findByIdAndDelete(id)

      res.status(200).json({
        message:"note deletd successfully",
      })
})
// patch /api/notes {To update note data}
app.patch("/api/notes/:id",async(req,res)=>{
    let id = req.params.id
    let {title,description} = req.body
    let updatedNote = await noteModel.findByIdAndUpdate(id,{title,description})
  
    res.status(200).json({
        message:"note updated successfully",
        updatedNote
    })
})
//handles api which are not created 
app.use("*name",(req,res)=>{ 
    res.sendFile(path.join(__dirname, ".\public\index.html"))
})

module.exports = app