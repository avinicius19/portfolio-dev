import React from 'react'
import projetos from '../data/projetos'
import './Projetos.css'

const Projetos = () => {
    return (
        <section id="projetos" className="section">
            <h2>Projetos</h2>

            <div className="projetos">

                {projetos.map((projeto) => (

                    < div className="card" key={projeto.id} >
                        <img
                            src={projeto.imagem}
                            alt={projeto.nome}
                            className="card-img"
                        />

                        <h3>{projeto.nome}</h3>

                        <p>{projeto.descricao}</p>
                        <div className="card-links">
                            <a
                                href={projeto.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-demo"
                            >
                                Ver projeto
                            </a>

                            <a href={projeto.repositorio}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-repo">Ver repositório</a>
                        </div>
                    </div>

                ))}

            </div>
        </section >
    )
}

export default Projetos

{/* <div className="card" key={projeto.id}>
                        <h3>{projeto.nome}</h3>
                        <p>{projeto.descricao}</p>
                        <img src={projeto.imagem} alt="Projeto para portifólio" />

                        <a href={projeto.link} target="_blank" className='preview'>
                            Ver projeto
                        </a>
                    </div> */}