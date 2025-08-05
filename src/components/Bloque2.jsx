import React from 'react';
import '../styles/Bloque2.css';
import doctorImage from '../assets/medico1.jpg'; // Cambiá esto según tu ruta de imagen

const Bloque2 = () => {
  return (
    <section className="bloque2-section">
      <div className="bloque2-header">
        <h2>We’re always looking for awesome people to join us</h2>
        <p>
          Diam nunc lacus lacus aliquam turpis enim. Eget hac velit est euismod lacus. Est non
          placerat nam arcu. Cras purus nibh cursus sit eu in id.
        </p>
      </div>

      <div className="bloque2-cards">
        <div className="bloque2-image">
          <img src={doctorImage} alt="Doctor" />
        </div>
        <div className="bloque2-roles">
          <div className="role-card">
            <h4>Full-time designer</h4>
            <p>
              Quis elit odio sed sit tellus. Enim euismod eu dolor molestie. Commodo sagittis egestas
              mattis pulvinar.
            </p>
          </div>
          <div className="role-card">
            <h4>Lead developer</h4>
            <p>
              Et mus enim donec habitasse varius. Et rhoncus consectetur magna egestas sed ultrices
              gravida.
            </p>
          </div>
          <div className="role-card">
            <h4>React Native developer</h4>
            <p>
              Venenatis potenti sed nibh egestas non enim sociis. Et consequat sit metus donec.
            </p>
          </div>
        </div>
      </div>

      <div className="bloque2-bottom">
        <h3>We approach work as a place to make the world better</h3>
        <p>
          Diam nunc lacus lacus aliquam turpis enim. Eget hac velit est euismod lacus. Est non
          placerat nam arcu. Cras purus nibh cursus sit eu in id. Sociis sit risus id. Sit facilisis
          dolor arcu.
        </p>

        <div className="bloque2-stats">
          <div className="stat-box light">
            <h4>250k</h4>
            <p>Usuarios en la plataforma que buscan profesionales con vocación.</p>
          </div>
          <div className="stat-box dark">
            <h4>$8.9 billion</h4>
            <p>
              We've invested that much in client-focused care to make the world a better place and
              raise standards.
            </p>
          </div>
          <div className="stat-box yellow">
            <h4>401,093</h4>
            <p>Transacciones de paz que se realizan en la plataforma cada año. El impacto es real.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Bloque2;
