import { useAtom } from "jotai"
import { deleteAtom, getLoadingAtom } from "./store/store"

const App = () => {
  const [todos] = useAtom(getLoadingAtom)
  const [, deleteUSer] = useAtom(deleteAtom)

  if(todos.state === 'loading') {
    return <div>Loading...</div>
  } 
  
  return (
    <>
    {todos.data?.map((el) => {
      return <>
      <div key={el.id}>
        <h2>{el.name}</h2>
        <button onClick={() => deleteUSer(el.id)}>delete</button>
      </div>
      </>
    })}
    </>
  )
}

export default App