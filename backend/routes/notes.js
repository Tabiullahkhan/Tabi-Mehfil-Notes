const router = require("express").Router()
const Note = require("../models/Note")

router.post("/", async(req,res)=>{
    const note = new Note(req.body)
    const saved = await note.save()
    res.json(saved)
})

router.get("/", async(req,res)=>{
    const notes = await Note.find()
    res.json(notes)
})

module.exports = router