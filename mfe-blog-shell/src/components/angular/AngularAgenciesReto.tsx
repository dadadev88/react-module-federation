import React, { useEffect, useState, useRef } from 'react';

// Esta función carga el módulo 'bootstrap' de Angular
function loadAngularBootstrap() {
  // 'appAngular16' es el 'remote' que definiste en webpack
  // './bootstrap' es el 'alias' que expusiste en Angular
  return import('feAgenciesReto/bootstrap');
}

interface AngularAgenciesRetoProps {
  mensaje: string;
}

const AngularAgenciesReto = () => {
  console.log('AngularAgenciesReto ==================>');
  const [isLoaded, setIsLoaded] = useState(false);
  const angularElementRef = useRef(null);

  // 1. Cargar el script de Angular
  useEffect(() => {
    loadAngularBootstrap().then((module) => {
      console.log('AngularAgenciesReto useEffect ==================>', module);
      setIsLoaded(true);
    });
  }, []);

  // 2. Manejar Eventos (Salidas de Angular)
  useEffect(() => {
    const currentElement = angularElementRef.current;

    // Si tu @Output() de Angular se llama 'eventoClick'
    const handleAngularEvent = (event: CustomEvent) => {
      console.log('Evento recibido desde Angular:', event.detail);
      // ... haz algo en React con event.detail
    };

    if (isLoaded && currentElement) {
      // @Output() se traduce a addEventListener
      currentElement.addEventListener('eventoClick', handleAngularEvent);
    }

    return () => {
      if (currentElement) {
        currentElement.removeEventListener('eventoClick', handleAngularEvent);
      }
    };
  }, [isLoaded]);


  if (!isLoaded) {
    return <div>Cargando componente de Angular...</div>;
  }

  // 3. Renderizar el Web Component
  return (
    <mi-tag-angular
      ref={angularElementRef}
    >
    </mi-tag-angular>
  );
};

export default AngularAgenciesReto;