import React from 'react';
import Header from '../components/Header';

const Terms: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      <Header title="Términos y Condiciones" />

      <div className="p-6 bg-white m-4 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="font-bold text-gray-900 mb-4">Términos de Uso - Metro Muv</h2>
        
        <div className="space-y-4 text-sm text-gray-600 text-justify leading-relaxed">
            <p>
                Bienvenido a Metro Muv. Al utilizar nuestra aplicación, aceptas cumplir con los siguientes términos y condiciones. Por favor, léelos cuidadosamente.
            </p>
            
            <h3 className="font-bold text-gray-800 pt-2">1. Uso de Puntos Bip</h3>
            <p>
                Los puntos obtenidos a través de misiones y recompensas son personales e intransferibles. No tienen valor monetario fuera del ecosistema de la aplicación y solo pueden ser canjeados por los beneficios listados en el catálogo vigente.
            </p>

            <h3 className="font-bold text-gray-800 pt-2">2. Responsabilidad del Usuario</h3>
            <p>
                El usuario es responsable de mantener la confidencialidad de su cuenta y contraseña. Metro Muv no se hace responsable por el uso no autorizado de su cuenta.
            </p>

            <h3 className="font-bold text-gray-800 pt-2">3. Modificaciones</h3>
            <p>
                Nos reservamos el derecho de modificar estos términos en cualquier momento. Las modificaciones entrarán en vigor inmediatamente después de su publicación en la aplicación.
            </p>

             <h3 className="font-bold text-gray-800 pt-2">4. Privacidad</h3>
            <p>
                Recopilamos datos de ubicación y uso para mejorar tu experiencia de viaje. Para más detalles, revisa nuestra Política de Privacidad.
            </p>
        </div>
      </div>
    </div>
  );
};

export default Terms;