import React from 'react'
import './Hero.css'
import FotoPerfil from '../img/fotoperfil.jpeg'

const Hero = () => {
    return (
        <section className="hero">

            <div className="hero-text">

                <h1>Antonio Costa</h1>

                <h2>Desenvolvedor Front-end</h2>

                <p>
                    Desenvolvedor JavaScript com foco em React, criando interfaces modernas e evoluindo para o desenvolvimento full stack.
                </p>

                <a href="#projetos" className="btn">
                    Ver projetos
                </a>

            </div>

            <div className="hero-img">
                <img src={FotoPerfil} alt="Antonio Costa" />
            </div>

        </section>
    )
}

export default Hero