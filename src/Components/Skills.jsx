import React from 'react'
import "./Skills.css"
import {
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaReact,
    FaGitAlt,
    FaNodeJs,

} from "react-icons/fa"


const Skills = () => {
    return (
        <section id="skills" className="section">

            <h2>Skills</h2>

            <div className="skills">

                <div className="skill">
                    <FaHtml5 />
                    <span>HTML</span>
                </div>

                <div className="skill">
                    <FaCss3Alt />
                    <span>CSS</span>
                </div>

                <div className="skill">
                    <FaJs />
                    <span>JavaScript</span>
                </div>



                <div className="skill">
                    <FaReact />
                    <span>React</span>
                </div>

                <div className="skill">
                    <FaGitAlt />
                    <span>Git</span>
                </div>

                <div className="skill">
                    <FaNodeJs />
                    <span>Node</span>
                </div>

            </div>

        </section>
    )
}

export default Skills