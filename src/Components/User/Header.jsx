import React from 'react'




const Header = () => {





  return (
    <div className="navbar">
        <div className="navbar-a">
          <h1>cInema</h1>
        </div>
        <ul className="navbar-b">
          <li><a href="/home">Home</a></li>
          <li><a href="/dashboard">Dashboard</a></li>
          <li><input type="search" placeholder='Search here..'/></li>
        </ul>
      </div>
  )
}

export default Header