import React, { useState } from 'react'
import './Header.css'
import { FaBars } from "react-icons/fa"

const Header = () => {

    const [menuAberto, setMenuAberto] = useState(false);

    return (
        <header className="header">
            <h1>Antonio Costa</h1>

            <div className="hamburger" onClick={(() => setMenuAberto(!menuAberto))}>
                <FaBars />
            </div>

            <nav className={menuAberto ? "nav active" : "nav"}>
                <a href="#sobre">Sobre</a>
                <a href="#skills">Skills</a>
                <a href="#projetos">Projetos</a>
                <a href="#contato">Contato</a>
            </nav>
        </header>

    )
}

export default Header