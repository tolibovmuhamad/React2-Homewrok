import { useDispatch, useSelector } from "react-redux"
import { addUser, deleteUser, editUser } from './reducer/counterSlice'
import { useState } from "react"


const App = () => {
  const { data } = useSelector((store) => store.todo)
  const dispatch = useDispatch()

  const [user, setUser] = useState({})
  const [open, setOpen] = useState(false)

  function edit(e) {
    e.preventDefault()
    dispatch(editUser({ id: user.id, name: e.target.name.value, job: e.target.job.value }))
    setOpen(false)
  }

  function add(e) {
    e.preventDefault()
    dispatch(addUser({ id: Date.now(), name: e.target.name.value, job: e.target.job.value }))
  }

  return (
    <div>
      <dialog open={open} onClose={() => setOpen(false)}>
        <form onSubmit={(e) => edit(e)}>
          <input type="text" name="name" defaultValue={user.name} />
          <input type="text" name="job" defaultValue={user.job} />
          <button type="submit">Save</button>
          <button type="button" onClick={() => setOpen(false)}>Cancel</button>
        </form>
      </dialog>

      <form onSubmit={(e) => add(e)}>
        <input type="text" name="name" />
        <input type="text" name="job" />
        <button type="submit">+</button>
      </form>

      {data.map((el) => {
        return <div key={el.id}>
          <h1>{el.name}</h1>
          <h3>{el.job}</h3>
          <div>
            <button onClick={() => dispatch(deleteUser(el.id))}>Delete</button>
            <button onClick={() => (setUser(el), setOpen(true))}>Edit</button>
          </div>
        </div>
      })}
    </div>
  )
}

export default App