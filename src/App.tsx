import { useAtom } from "jotai"
import { useDispatch, useSelector } from "react-redux"
import { addAtom, dataAtom, deleteAtom, editAtom } from "./store/jotai"
import { todo } from "./store/zustand"
import { MdDeleteOutline, MdEdit } from "react-icons/md"
import { deleteUser, addUser, editUser } from "./slice/slice"
import { useState } from "react"
import { IoIosInformationCircleOutline } from "react-icons/io"

const App = () => {
  const data = useSelector((state) => state.counter.data)

  const dispatch = useDispatch()

  const [data2] = useAtom(dataAtom)
  const [, deleteUser2] = useAtom(deleteAtom)
  const [, addUser2] = useAtom(addAtom)
  const [, editUser2] = useAtom(editAtom)

  const { data1, deleteUser1, addUser1, editUser1 } = todo()


  const maindata = data?.map((user, index) => ({
    ...user,
    ...data1?.[index],
    ...data2?.[index],
  }));

  const [serch, setSerch] = useState("")

  const resultSerch = maindata.filter((el) => el.name.toLowerCase().includes(serch.toLowerCase()))

  const [userinfo, setUserinfo] = useState({})
  const [openinfo, setOpeninfo] = useState(false)

  const [open, setOpen] = useState(false)
  const [openedit, setOpenedit] = useState(false)
  const [user, setUser] = useState({})


  function add(e) {
    e.preventDefault()
    dispatch(addUser({ id: Date.now(), role: e.target.role.value }))
    addUser1({ id: Date.now(), name: e.target.name.value, email: e.target.email.value })
    addUser2({ id: Date.now(), age: e.target.age.value, city: e.target.city.value })
    setOpen(false)
    e.target.name.value = ""
    e.target.email.value = ""
    e.target.city.value = ""
    e.target.age.value = ""
    e.target.role.value = ""
  }

  function edit(e) {
    e.preventDefault()
    dispatch(editUser({ id: user.id, role: e.target.roleedit.value }))
    editUser1({ id: user.id, name: e.target.nameedit.value, email: e.target.emailedit.value })
    editUser2({ id: user.id, age: e.target.ageedit.value, city: e.target.cityedit.value })
    setOpenedit(false)
    e.target.nameedit.value = ""
    e.target.emailedit.value = ""
    e.target.cityedit.value = ""
    e.target.ageedit.value = ""
    e.target.roleedit.value = ""
  }


  return (
    <>
      <div style={{display: "flex", justifyContent: "space-around", width: "100%", }}>
        <button style={{width: "120px", borderRadius: "15px", textAlign: "center", padding: "10px", marginTop: "15px"}} onClick={() => setOpen(true)}>Add</button>
        <input style={{width: "120px", borderRadius: "15px", textAlign: "center", padding: "10px", marginTop: "15px"}} type="text" onChange={(e) => setSerch(e.target.value)} placeholder="Search" />
      </div>

      <dialog open={open}>
        <form onSubmit={(e) => add(e)}>
          <input type="text" name="name" placeholder="Name" />
          <input type="text" name="email" placeholder="Email" />
          <input type="text" name="city" placeholder="City" />
          <input type="text" name="age" placeholder="Age" />
          <input type="text" name="role" placeholder="Role" />
          <button type="submit">Add</button>
          <button type="button" onClick={() => setOpen(false)}>Cancel</button>
        </form>
      </dialog>

      <dialog open={openedit}>
        <form onSubmit={(e) => edit(e)}>
          <input type="text" name="nameedit" defaultValue={user.name} />
          <input type="text" name="emailedit" defaultValue={user.email} />
          <input type="text" name="cityedit" defaultValue={user.city} />
          <input type="text" name="ageedit" defaultValue={user.age} />
          <input type="text" name="roleedit" defaultValue={user.role} />
          <button type="submit">Add</button>
          <button type="button" onClick={() => setOpenedit(false)}>Cancel</button>
        </form>
      </dialog>


      <dialog open={openinfo} style={{height: "600px", marginRight: "0px", position: "absolute"}}>
        <h1>{userinfo.name}</h1>
        <h1>{userinfo.email}</h1>
        <h1>{userinfo.city}</h1>
        <h1>{userinfo.age}</h1>
        <h1>{userinfo.role}</h1>
        <h1>{userinfo.status ? "Active" : "Inactive"}</h1>
        <button onClick={() => setOpeninfo(false)}>Cancel</button>
      </dialog>


      <table border={1} style={{ width: "100%", borderCollapse: "collapse", marginTop: "50px",  }}>
        <thead>
          <tr>
            <th></th>
            <th>Name</th>
            <th>Email</th>
            <th>City</th>
            <th>Age</th>
            <th>Role</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {resultSerch?.map((item) => (
            <tr key={item.id}>
              <td style={{ textAlign: "center", paddingTop: "10px", paddingBottom: "10px" }}><input type="checkbox" checked={item.status} onClick={() => dispatch(editUser({ ...item, status: !item.status }))} /></td>
              <td style={{ textAlign: "center", paddingTop: "10px", paddingBottom: "10px" }}>{item.name}</td>
              <td style={{ textAlign: "center", paddingTop: "10px", paddingBottom: "10px" }}>{item.email}</td>
              <td style={{ textAlign: "center", paddingTop: "10px", paddingBottom: "10px" }}>{item.city}</td>
              <td style={{ textAlign: "center", paddingTop: "10px", paddingBottom: "10px" }}>{item.age}</td>
              <td style={{ textAlign: "center", paddingTop: "10px", paddingBottom: "10px" }}>{item.role}</td>
              <td style={{ textAlign: "center", paddingTop: "10px", paddingBottom: "10px" }}>{item.status ? "Active" : "Inactive"}</td>
              <td style={{ textAlign: "center", paddingTop: "10px", paddingBottom: "10px" }}>
                <div>
                  <MdDeleteOutline size={18} onClick={() => (dispatch(deleteUser(item.id)), deleteUser2(item.id), deleteUser1(item.id))} />
                  <MdEdit onClick={() => (setOpenedit(true), setUser(item))} size={18} />
                  <IoIosInformationCircleOutline onClick={() => { setUserinfo(item); setOpeninfo(true) }} size={18} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default App