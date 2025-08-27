import { Link } from "react-router-dom"
import { useContext } from 'react' 
import DataContext from './Context/DataContext'

const Nav = () => {

    const { search, setSearch }= useContext(DataContext)
    return (
      <nav className="nav">
          <form className="formstyle" onSubmit={(e)=>e.preventDefault()}>
            <label htmlFor="search">Search Posts</label>
            <input 
               id="search"
               type='text'
               value={search}
               onChange={(e)=>setSearch(e.target.value)}
            />
          </form>
          <ul>
            <li><Link style={{textDecoration: 'none', color:'black', backgroundColor:'white',padding:'10px', borderRadius: '5px', fontWeight:'bold'}} to='/'>Home</Link></li>
            <li><Link style={{textDecoration: 'none', color:'black', backgroundColor:'white',padding:'10px', borderRadius: '5px', fontWeight:'bold'}} to='/post'>Post</Link></li>
            <li><Link style={{textDecoration: 'none', color:'black', backgroundColor:'white',padding:'10px', borderRadius: '5px', fontWeight:'bold'}} to='/about'>About</Link></li>
          </ul>
      </nav>
    )
  }
  
  export default Nav