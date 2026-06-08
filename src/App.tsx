import { useEffect, useState } from "react"
import { useData } from "./userlist"

export default function App() {
  const { getUser, data } = useData()
  const [open, setOpen] = useState(false)

  useEffect(()=> {
     getUser()
  }, [])
  return (
    <>
      {data.map((e) => {
      return <div>
          <p>{e.name}</p>
          <p>{e.description}</p>
          <img src={e.images.map((item) => )} alt="" />
        </div>
      })}
      
    </>
  )
}
