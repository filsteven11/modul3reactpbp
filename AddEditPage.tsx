import { useAppSelector } from '../hooks/useAppSelector'
import { Navigate } from 'react-router-dom'
import { useState } from 'react'

const AddEditPage = () => {
  const { userInfo } = useAppSelector((state) => state.auth)

  const [title, setTitle] = useState('')

  if (!userInfo) {
    return <Navigate to="/login" />
  }

  const handleSubmit = () => {
    console.log('Submit:', title)
  }

  return (
    <div>
      <h2>Add / Edit Page</h2>

      <input
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={handleSubmit}>Save</button>
    </div>
  )
}

export default AddEditPage
