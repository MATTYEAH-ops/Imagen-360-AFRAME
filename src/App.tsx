import React, { useState, useEffect, type JSX } from 'react';
import { Entity, Scene } from 'aframe-react';
import HelloName from './components/Hello Name';

const App: React.FC = (): JSX.Element => {
  const [message, setMessage] = useState('');

  useEffect((): void => {
    const box: Element | null = document.querySelector('a-box');
    if (box) {
      box.addEventListener('click', (): void => {
        (box as any).setAttribute('color', 'blue');
      });
    }
  }, []);
  const Diamante: React.FC = () => {
    const handleClick = (): void => {
      setMessage('Este es un diamante 3D. Detalles: Radio = 1, Detalle = 2.');
    };

    return (
      <Entity
        geometry={{
          primitive: 'tetrahedron',
          radius: 1,
          detail: 2,
        }}
        material={{ color: 'blue', opacity: 0.8, transparent: true }}
        position="0 1.5 -3"
        events={{ click: handleClick }}
      />
    );
  };
  return (
    <Scene>
      <Entity primitive="a-sky" src="/360.jpg" rotation="0 -90 0" />
      <Entity primitive="a-camera">
        <Entity primitive="a-cursor" color="yellow" />
      </Entity>
      <Diamante />
      <Entity
        text={{
          value: message,
          align: 'center',
          width: 6,
          color: 'white',
        }}
        position="0 1.5 -2" // Ajusté la posición para que esté delante del diamante
      />
      <HelloName name="Usuario" />
    </Scene>
  );
};

export default App;