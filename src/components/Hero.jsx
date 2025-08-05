import React from 'react';
import '../styles/Hero.css';
import heroImg from '../assets/foto.jpg';


const Hero1 = () => {
  return (
    <section className="hero-section">
      <div className="overlay">
        <div className="hero-content">
          <h1>Encontrá a tu Médico ideal</h1>
          <div className="search-box">
            <label className="label">Busca a tu médico</label>
            <div className="search-fields">
              <select className="select">
                <option value="">Especialidad</option>
                <option value="cardiologia">Cardiología</option>
                <option value="pediatria">Pediatría</option>
                <option value="dermatologia">Dermatología</option>
              </select>
              <input
                type="text"
                placeholder="Ingresa el nombre de tu médico, zona o especialidad"
              />
              <button className="btn-buscar">Buscar</button>
            </div>
            <p className="subtext">Busca entre cientos de médicos en todo Argentina</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero1;
