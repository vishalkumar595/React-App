
import{NavLink} from "react-router-dom"
const Navbar = () => {
  return (
    <div>
        <NavLink to="/Home">Home</NavLink>
        <NavLink to="/About">About</NavLink>
        <NavLink to="/Contact">Contact</NavLink>
        </div>
  )
}

export default Navbar