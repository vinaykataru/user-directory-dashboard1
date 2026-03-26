import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'

const UserDetails = () => {
  const {id} = useParams()
  const [user, setUser] = useState(null)

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data))
  }, [id])

  // ✅ FIX: wait until data loads
  if (!user) {
    return <h1>Loading...</h1>
  }

  return (
    <div>
      <h1>{user.name}</h1>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>

      <h2>Address</h2>
      <p>
        {user.address.street}, {user.address.city}
      </p>

      <h2>Company</h2>
      <p>{user.company.name}</p>
    </div>
  )
}

export default UserDetails