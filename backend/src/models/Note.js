import mongoose, { mongo }  from "mongoose";
//1-create schema 
//2-model based off of that schema 

const noteSchema=new mongoose.Schema(
    {
        title:{
            type:String,
            required:true,
        },
        content:{
            type:String,
            required:true,
        },
    },
    {timestamps:true} // by default mongoose gives you Created At , Updated At 
);

// creating the model 
const Note=mongoose.model("Note",noteSchema);
export default Note;