import React from 'react';

const Hero = () => {
  return (
    <section id="inicio" className="hero" aria-label="Portada">
      <div className="hero-tarjeta">
        <div className="hero-logo-circulo">
          <img
            src="https://i.postimg.cc/rwtYGqtR/logo-me.jpg"
            alt="Logo de la Mundo Esotérico"
            width="130"
            height="130"
          />
        </div>
        <div className="hero-texto">
          <h1 className="hero-titulo">Bienvenidos a Mundo Esotérico</h1>
          <p className="hero-slogan">✨ Tú espacio de buena vibra ✨</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;