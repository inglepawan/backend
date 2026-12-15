import { useState } from 'react'
import axios from "axios"


function App() {

  const [ notes, setNotes ] = useState([
    {
      name : "Pawan",
      age : 27
    },
    {
      name : "Swati",
      age : 27
    },
    {
      name : "Nandini",
      age : 27
    },
    {
      name : "Tanu",
      age : 27
    }
  ])

  axios.get('http://localhost:3000/notes')
  .then((res)=>{
    setNotes(res.data.notes)
  })

  
  return (
    <>
    <div className="notes flex gap-2 p-5 ">
      {
        notes.map(note =>{
          return<div className="rounded-xl p-3 bg-[#494949] max-w-sm">
                  <h1>{note.name}</h1>
                  <h4>{note.age}</h4>
      </div>
        })
      }
    </div>
    </>
  )
}

export default App
