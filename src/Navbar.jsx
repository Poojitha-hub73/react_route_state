import "./Navbar.css"
import {Link} from 'react-router-dom'

function Navbar(){
return(
    <div id="nav"><h1>IT Solutions</h1>
    <div id="nav_links">
    <Link to="/Counter">Counter</Link>
    <Link to="/BgChanger">BgChanger</Link>
    <Link to="/InputHandler">InputHandler</Link>
    </div></div>

)
}
export default Navbar