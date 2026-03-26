import {Component} from 'react'
import {Link} from 'react-router-dom'
import { FaSearch } from "react-icons/fa";
import { FaSortAlphaUp } from "react-icons/fa";

import './dashboard.css'

class Dashboard extends Component {
  state = {
    usersList: [],
    searchInput: '',
    sortBy: '',
    order: 'asc',
  }

  componentDidMount() {
    this.getUserLists()
  }

  getUserLists = async () => {
    const url = 'https://jsonplaceholder.typicode.com/users'
    const response = await fetch(url)
    const data = await response.json()
    this.setState({usersList: data})
  }

  onChangeSearch = event => {
    this.setState({searchInput: event.target.value})
  }

  onSort = field => {
    const {order} = this.state
    const newOrder = order==='asc' ? 'desc' : 'asc'
    this.setState({sortBy: field, order: newOrder})
  }

  getFilteredSortedList = () => {
    const {usersList, searchInput, sortBy, order} = this.state

    let filtered = usersList.filter(user =>
      user.name.toLowerCase().includes(searchInput.toLowerCase()) ||
      user.email.toLowerCase().includes(searchInput.toLowerCase())
    )

    if (sortBy !== '') {
      filtered.sort((a, b) => {
        const valA = sortBy === 'company' ? a.company.name : a.name
        const valB = sortBy === 'company' ? b.company.name : b.name

        return order === 'asc'
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA)
      })
    }

    return filtered
  }

  render() {
    const {searchInput} = this.state
    const users = this.getFilteredSortedList()

    return (
      <div className="dashboard-container">
        <h1 className='main-heading'>User Dashboard</h1>

        <div className='search-container'>
        <input
          type="search"
          value={searchInput}
          onChange={this.onChangeSearch}
          placeholder="Search by name or email"
          className='input-container'
        />
        <FaSearch/>
        </div>


        <div className='sorting-containers'>
            <button onClick={() => this.onSort('name')}>Sort Name</button>
        <FaSortAlphaUp />
        <button onClick={() => this.onSort('company')}>Sort Company</button>
        <FaSortAlphaUp/>
        </div>

        <table border="1" cellPadding="10">
          <thead>
            <tr className='boxes-container'>
              <th>Name</th> 
              <th>Email</th>
              <th>Phone</th>
              <th>Company</th>
            </tr>
          </thead>

          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>
                  <Link to={`/user/${user.id}`} className='nav-user'>{user.name}</Link>
                </td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>{user.company.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
}

export default Dashboard