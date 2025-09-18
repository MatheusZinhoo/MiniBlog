import style from "./Navbar.module.css"
import {NavLink} from 'react-router-dom'
import { useAuthValue } from "../context/AuthContent"
import { useAuthentication } from "../hooks/useAuthentication"

const Navbar = () => {
  const { user } = useAuthValue() || {}
  const { logout } = useAuthentication()

  return (
    <nav className={style.navbar}>
       <NavLink to="/"className={style.brand}>mini <span>Blog</span></NavLink>
       <ul className={style.links_list}>
        <li>
            <NavLink to="/" className={({isActive}) => (isActive ? style.active : "")}>Home</NavLink>
        </li>
        <li>
            <NavLink to="/about" className={({isActive}) => (isActive ? style.active : "")}>About</NavLink>
        </li>
        {user && (
          <>
            <li>
                <NavLink to="/create/Post" className={({isActive}) => (isActive ? style.active : "")}>CreatePost</NavLink>
            </li>
            <li>
                <NavLink to="/dashboard" className={({isActive}) => (isActive ? style.active : "")}>dashboard</NavLink>
            </li>
          </>
        )}

        {!user && (
          <>
            <li>
                <NavLink to="/register" className={({isActive}) => (isActive ? style.active : "")}>Register</NavLink>
            </li>
            <li>
                <NavLink to="/login" className={({isActive}) => (isActive ? style.active : "")}>Login</NavLink>
            </li>
          </>
        )}
        {user && (
          <li>
              <button onClick={logout}>Sair</button>
          </li>
        )}
        </ul> 
    </nav>
  )
}

export default Navbar