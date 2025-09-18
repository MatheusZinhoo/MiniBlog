import style from "./About.module.css"
import { Link } from "react-router-dom"
const About = () => {
  return (
    <div className={style.about}>
        <h2>Sobre o Mini Blog</h2>
        <p>Esse projeto foi feito com React e Firebase</p>
        <Link to="/create/Post" className="btn">Criar Post</Link>
    </div>
  )
}

export default About