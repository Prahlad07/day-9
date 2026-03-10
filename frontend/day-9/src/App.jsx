import React from 'react'
import { useState } from 'react'
import axios from "axios"
import { useEffect } from 'react'
const App = () => {

  const [notes, setNotes] = useState([])

  const [title, setTitle] = useState('')
  const [description, setDesc] = useState('')

  const [editId, setEditId] = useState('')

  async function formHandler(e){
  e.preventDefault()

  if(editId){
    await axios.patch(
      `http://localhost:3000/api/notes/${editId}`,
      { title, description }
    )
    setEditId("")
  } else {
    await axios.post(
      "http://localhost:3000/api/notes",
      { title, description }
    )
  }

  // Ye dono cases ke liye common hoga
  setTitle("")
  setDesc("")
  fetchNotes()
}

   async function fetchNotes(){
    let res = await axios.get("http://localhost:3000/api/notes") // fetching notes from the database 
    console.log(res.data);
    setNotes(res.data.notes)
    
     }
  useEffect(()=>{
         fetchNotes()
  },[])

  async function deleteNote(noteId){
    await axios.delete(`http://localhost:3000/api/notes/${noteId}`) // deleteing notes 
    fetchNotes()
  }
  
  
  

  return (

    <div className="app-container">
  
  <form className="note-create-form" onSubmit={formHandler}>
  <h2>Create Note</h2>

  <div className="input-group">
    <input
      type="text"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      required
    />
    <label>Enter Title</label>
  </div>

  <div className="input-group">
    <input
      type="text"
      value={description}
      onChange={(e) => setDesc(e.target.value)}
      required
    />
    <label>Enter Description</label>
  </div>

  <button type="submit">
  {editId ? "Update Note" : "Add Note"}
</button>
</form>

  <div className="notes-container">
    {notes.map((note) => (
      <div key={note._id} className="note-card">
        <h3>{note.title}</h3>
        <p>{note.description}</p>
        <div className="btn-group">
           <button
            className="delete-btn"
            onClick={() => deleteNote(note._id)}
           >
             Delete
           </button>

           <button
             className="update-btn"
             onClick={() => {
               setTitle(note.title)
               setDesc(note.description)
               setEditId(note._id)
             }}
           >
             Update
           </button>
</div>
      </div>
    ))}
  </div>
  
</div>

      
  )
}

export default App
