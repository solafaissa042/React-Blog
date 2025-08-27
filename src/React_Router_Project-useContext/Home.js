import Feed from "./Feed"
import { useContext } from 'react' 
import DataContext from './Context/DataContext'


const Home = () => {

  const { searchResults }= useContext(DataContext)

    return (
      <main className="home">
          {searchResults.length ? (
            <Feed posts={searchResults}/>
          ):(
            <p style={{marginTop:"2rem",color:'white',fontSize:'40px'}}>No posts to display</p>
          )}
      </main>
    )
  }
  
  export default Home 