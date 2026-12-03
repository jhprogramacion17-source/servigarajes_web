import React from 'react';
import { ShieldCheck, User, FileText, Lock, Gavel, Edit } from 'lucide-react';
import { Link } from 'react-router';

const TermsAndConditions = () => {
  const sections = [
    {
      icon: FileText,
      title: "Aceptación de los Términos",
      content: [
        "Bienvenido a servigarajes.com. Al acceder y utilizar este sitio web, usted acepta y se compromete a cumplir los presentes Términos y Condiciones en su totalidad. Si no está de acuerdo con alguna de las cláusulas, le solicitamos que se abstenga de utilizar el sitio.",
      ],
    },
    {
      icon: User,
      title: "Uso del Sitio y Responsabilidades del Usuario",
      content: [
        "El usuario se compromete a hacer un uso adecuado y lícito del sitio web, de conformidad con la legislación aplicable. Queda estrictamente prohibido:",
        "<strong>-</strong> Realizar actividades ilícitas, fraudulentas o que atenten contra los derechos de Servi Garajes S.A.S o de terceros.",
        "<strong>-</strong> Introducir o difundir virus informáticos o cualquier otro sistema físico o lógico que sea susceptible de provocar daños en los sistemas de la empresa.",
        "<strong>-</strong> Utilizar los formularios de contacto con fines distintos a la solicitud de información o cotizaciones, como el envío de spam o contenido no solicitado.",
      ],
    },
    {
      icon: ShieldCheck,
      title: "Propiedad Intelectual",
      content: [
        "Todo el contenido de este sitio web, incluyendo textos, gráficos, logotipos, imágenes y software, es propiedad exclusiva de <strong>Servi Garajes S.A.S</strong> o de sus proveedores de contenido, y está protegido por las leyes de propiedad intelectual de Colombia. Queda prohibida su reproducción, distribución o modificación sin autorización expresa.",
      ],
    },
    {
      icon: Gavel,
      title: "Protección de Datos Personales (Ley 1581 y Decreto 1377)",
      content: [
        "En cumplimiento de la Ley 1581 de 2012 y el Decreto 1377 de 2013, le informamos que los datos personales que usted nos proporcione a través de los formularios serán tratados de acuerdo con nuestra <strong><a href='/politica-de-privacidad' class='text-servi-red hover:underline'>Política de Privacidad</a></strong>.",
        "Como titular de los datos, usted tiene derecho a conocer, actualizar, rectificar y suprimir su información, así como a revocar su autorización. Para ejercer estos derechos, puede contactarnos en <strong>servigarajes@gmail.com</strong>.",
      ],
    },
    {
      icon: Lock,
      title: "Medidas de Seguridad",
      content: [
        "Este sitio web utiliza un certificado de seguridad y el protocolo <strong>HTTPS</strong> para garantizar que la comunicación y la transmisión de datos entre su navegador y nuestros servidores se realicen de forma cifrada y segura, protegiendo la confidencialidad de su información.",
      ],
    },
    {
      icon: Edit,
      title: "Modificación de los Términos",
      content: [
        "<strong>Servi Garajes S.A.S</strong> se reserva el derecho de modificar estos Términos y Condiciones en cualquier momento. Cualquier cambio será publicado en esta página, y se actualizará la fecha de 'Última actualización'. Le recomendamos revisar esta sección periódicamente.",
      ],
    },
  ];

  return (
    <>
      <div className="bg-servi-white min-h-screen">
        <header className="bg-white shadow-md sticky top-0 z-10">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-4">
                     <img src="https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/7b94c9b26fffc2960a83dff3822f7fad.png" alt="Servi Garajes Logo" className="h-14 w-auto" />
                </Link>
                <Link to="/" className="bg-servi-red text-white font-semibold px-6 py-2 rounded-full hover:bg-servi-red-dark transition-colors">
                    Volver al Inicio
                </Link>
            </div>
        </header>

        <main className="container mx-auto px-6 py-12 md:py-20">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mb-4 text-gray-800">
              Términos y <span className="text-servi-red">Condiciones</span>
            </h1>
            <p className="text-center text-gray-600 mb-12 text-base md:text-lg">
              Última actualización: 19 de Septiembre de 2025.
            </p>

            <div className="space-y-12">
              {sections.map((section, index) => (
                <div key={index} className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border-l-4 border-servi-red">
                  <div className="flex items-center mb-6">
                    <section.icon className="h-8 w-8 text-servi-red mr-4" />
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">{section.title}</h2>
                  </div>
                  <div className="prose prose-base md:prose-lg max-w-none text-gray-700 space-y-4">
                    {section.content.map((paragraph, pIndex) => (
                      <p key={pIndex} dangerouslySetInnerHTML={{ __html: paragraph }} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>

        <footer className="bg-gray-800 text-white mt-20">
            <div className="container mx-auto px-6 py-8 text-center">
                <p className="text-gray-400 text-sm">© 2025 Servi Garajes S.A.S. Todos los derechos reservados.</p>
            </div>
        </footer>
      </div>
    </>
  );
};

export default TermsAndConditions;