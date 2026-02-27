import Note from "../models/Note.js";

export async function getAllNotes(req,res)
{
 try{
 const notes=await Note.find().sort({createdAt:-1}); // show the newest note first ,,, try 1 instead of -1 
 res.status(200).json(notes);
 }catch(error){
    console.error("Error in getAllNotes controller ",error)
res.status(500).json({message:"Internal Server Error"})
 }
}

export async function getNoteById(req,res) 
{
    try{
        const note=await Note.findById(req.params.id)
        if(!note) return res.status(404).json({message:"Note not found "})
      //  res.status(200).json({note:note});
        res.status(200).json(note);
    } catch(error)
    {
         console.error("Error in getNoteById controller ",error)
         res.status(500).json({message:"Internal Server Error"})
    }   
}
   

export async function createNotes(req, res) {
  try {
    const { title, content } = req.body;
    const newNote = new Note({ title, content });

    const savedNote = await newNote.save(); 
    res.status(201).json({
      message: "Note Created Successfully",
      note: savedNote,
    });
  } catch (error) {
    console.error("Error in createNotes controller ", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

export async  function UpdateNote(req,res){
try{
const {title,content}=req.body;
const updatedNote=await Note.findByIdAndUpdate(req.params.id,{title,content},{new:true,});
if(!updatedNote) return res.status(404).json({message:"Note not found"});

res.status(200).json({
    message:"Note updated Successfully ",
    note:updatedNote,
})
}catch(error){
   console.error("Error in UpdateNote controller ", error);
    res.status(500).json({ message: "Internal Server Error" });
}
}

export async function deleteNote(req,res)
{
 try{
 const todelete=await Note.findByIdAndDelete(req.params.id);
 if(!todelete) return res.status(404).json({message:"Note not found"});

 res.status(200).json({message:"Note deleted Successfully"});
 }catch(error){
      console.error("Error in deleteNote controller ", error);
    res.status(500).json({ message: "Internal Server Error" });
 }
}