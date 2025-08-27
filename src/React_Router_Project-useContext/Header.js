import {FaLaptop, FaTabletAlt, FaMobileAlt} from 'react-icons/fa'
import useWindowsize from './hooks/useWindowSize'


const Header = ({ title }) => {

  const { width }= useWindowsize()
  
  return (
    <header className="header">
        <h1>{title}</h1>
        <span>
          { width < 768 ? <FaMobileAlt />
          : width < 992 ? <FaTabletAlt />
          :<FaLaptop />
          }
        </span>
    </header>
  )
}

export default Header