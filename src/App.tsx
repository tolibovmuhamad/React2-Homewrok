import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { deleteUser, getUser } from "./slice/slice"


const App = () => {
  const dispatch = useDispatch()

  const { data } = useSelector((state) => state.counter)
console.log(data);

  useEffect(() => {
    dispatch(getUser())
  }, [])
  return (
    <>
    {data.map((el) => (
      <div key={el.id}>
        {el.name}
        <button onClick={() => (dispatch(deleteUser(el.id)))}>delere</button>
      </div>
    ))}
    </>
  )
}

export default App