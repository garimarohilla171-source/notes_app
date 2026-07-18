const express = require("express");
const path = require("path");
const app = express();

app.use(express.json());

const notes = [];
// POST - create a note
app.post("/notes",(req,res)=>{
    const note = req.body.note;
    notes.push(note);

    res.json({
        message : "Done!"
    })
})

// GET - get all my notes (previous notes)
app.get("/notes",(req,res)=>{
    res.json({
        notes
    })
})

app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"notes.html"));
})


app.listen(4000);