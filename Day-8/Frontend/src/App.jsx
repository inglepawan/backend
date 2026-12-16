import { useEffect, useState } from 'react'
import axios from "axios"


function App() {

  const [notes, setNotes] = useState([])

  function fetchNotes() {
    axios.get('https://backend-av7f.onrender.com/notes')
      .then((res) => {
        setNotes(res.data.notes)
      })
  }



  // After my component renders, execute the code written inside this function
  useEffect(() => {
    fetchNotes()
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    const { name, age, email } = e.target.elements
    console.log(name.value, age.value, email.value)

    //sending data to body in boj format like we use to do in postman in json format
    axios.post("https://backend-av7f.onrender.com/notes", {
      name: name.value,
      age: age.value,
      email: email.value
    })
      .then(res => {
        console.log(res.data)
        e.target.reset()
        fetchNotes()  // fetching the updated notes data 
      })
  }
  function deleteNote(noteId) {
    axios.delete("https://backend-av7f.onrender.com/notes/"+noteId)
      .then(res => {
        console.log(res.data)
        fetchNotes()
      })
  }

  // function updateNote(){
  //   axios.patch("https://backend-av7f.onrender.com/notes/"+noteId)
  //   .then(res=>{
  //     console.log(res.params._id)
  //     fetchNotes()
  //   })
  // }


  return (
    <>
      <form className="create-note flex gap-3 m-2 p-3 bg-white" onSubmit={handleSubmit}>
        <input name='name' type="text" placeholder='Enter Name' required />
        <input name='age' type="number" placeholder='Enter Age' required />
        <input name='email' type="email" placeholder='Enter Email' required />
        <button>Create Note</button>
      </form>
      <div className="notes flex gap-2 p-5 flex-wrap">
        {
          notes.map(note => {
            return <div className="rounded-xl p-3 bg-[#494949] max-w-sm">
              <h1>{note.name}</h1>
              <h4>{note.age}</h4>
              <button onClick={() => { deleteNote(note._id) }} className='bg-green-700 text-white rounded-2xl p-2 m-2 active:hover:scale-125'>Delete</button>
              <button onClick={()=>{ updateNote(note._id)}}>✏️</button>
            </div>
          })
        }
      </div>
    </>
  )
}

export default App
