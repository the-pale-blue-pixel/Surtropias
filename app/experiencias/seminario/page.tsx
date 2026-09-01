import Header from '../../Header';
import './seminario.css';
import './seminario-year.css';

const participants = [
  ['@galeriabarriosbajos', 'https://www.instagram.com/galeriabarriosbajos/', 'Gabriela Urrutia', 'Valdivia'],
  ['@liquenlab_magallanes', 'https://www.instagram.com/liquenlab_magallanes/', 'Sandra Ulloa', 'Punta Arenas'],
  ['@_todalateoriadeluniverso', 'https://www.instagram.com/_todalateoriadeluniverso/', 'Susana Chau', 'Concepción'],
  ['@komespaciocreacion', 'https://www.instagram.com/komespaciocreacion/', 'Isaac Brand y Nicole Aliste', 'Temuco'],
  ['@fundacionmanzanaverde', 'https://www.instagram.com/fundacionmanzanaverde/', 'Débora Ramírez', 'Concepción'],
  ['@redquincho', 'https://www.instagram.com/redquincho/', 'Eduardo Saubidet', 'Argentina'],
  ['@casavaras', 'https://www.instagram.com/casavaras/', 'Magdalena Aguirre', 'Temuco'],
  ['@efatrawun', 'https://www.instagram.com/efatrawun/', 'Gonzalo Castro-Colimil', 'Temuco'],
  ['@checoeslovaquia', 'https://www.instagram.com/checoeslovaquia/', 'Rayen Morales', 'Santiago'],
  ['@sierraplataforma', 'https://www.instagram.com/sierraplataforma/', 'Rosa Santoni', 'Malalcahuello'],
  ['@editorialalmacen', 'https://www.instagram.com/editorialalmacen/', 'Carolina Opazo', 'Concepción'],
  ['@ko_panqui', 'https://www.instagram.com/ko_panqui/', 'Claudio Ansorena', 'Curarrehue'],
  ['@fundacionmaradentro', 'https://www.instagram.com/fundacionmaradentro/', 'Maya Errazuriz', 'Pucón'],
];

export default function Seminario() {
  return <main className="seminario-shell"><Header /><div className="seminario-page">
    <header className="seminario-intro"><p className="seminario-kicker">Seminario</p><h1>Seminario Surtropías:<br />Residencias de arte y prácticas descentralizadas</h1><div className="seminario-lead"><p>Un espacio de diálogo y reflexión sobre las residencias de arte y las prácticas descentralizadas al Sur del Sur. Nos reuniremos para compartir experiencias, cuestionar lógicas establecidas y construir redes de cooperación.</p><p>Buscaremos orientar nuestras discusiones a través de preguntas como: ¿Qué significa construir “conocimientos transfronterizos” en la práctica cotidiana de una residencia?, ¿cómo podemos imaginar formas de circulación y cooperación que no reproduzcan lógicas extractivas? y ¿qué aprendizajes pueden compartirse entre iniciativas del sur de Chile y otros contextos del Sur Global?</p></div></header>
    <section className="seminario-editorial"><div className="seminario-copy"><p>El seminario se enmarca en la necesidad de fortalecer redes de residencias artísticas y espacios culturales en el sur de Chile, promoviendo un espacio para compartir y conocer modelos de gestión descentralizados, sostenibles y situados. En un contexto de centralización cultural, este encuentro busca generar instancias de reflexión, intercambio y articulación entre artistas, investigadores, gestores y comunidades.</p><p>Se reconoce el rol de las residencias como espacios de experimentación, diálogo intercultural e investigación, que apuestan por iniciativas arraigadas en la creación desde territorios excéntricos. En este marco, el seminario propone profundizar en los aprendizajes adquiridos y en los desafíos que enfrentan estos proyectos culturales, explorando modelos de autogestión colaborativos, basados en el respeto y reconocimiento de la diversidad territorial.</p><p>La programación contempla una charla, mesas de conversación y espacios internos de trabajo, con el objetivo de construir colectivamente una hoja de ruta para fortalecer la Red Surtropías y fomentar la colaboración interterritorial en el sur del sur.</p></div><div className="seminario-gallery"><img src="/assets/seminario/seminario-01.jpg" alt="Registro del Seminario Surtropías"/><img src="/assets/seminario/seminario-02.jpg" alt="Registro del Seminario Surtropías"/><div className="seminario-gallery-pair"><img src="/assets/seminario/seminario-04.jpg" alt="Mesa de conversación del Seminario Surtropías"/><img src="/assets/seminario/seminario-03.jpg" alt="Registro del Seminario Surtropías"/></div></div></section>
    <section className="seminario-participants"><div className="participants-heading"><p className="seminario-kicker">Red de colaboración</p><h2>Participantes</h2></div><div className="participants-list">{participants.map(([account,url,person,place]) => <div className="participant" key={account}><a href={url} target="_blank" rel="noreferrer">{account}</a><p>{person} <span>({place})</span></p></div>)}</div></section>
    <section className="seminario-closing">{[5,6].map(n => <img key={n} src={`/assets/seminario/seminario-0${n}.jpg`} alt="Encuentro y mesas de trabajo del Seminario Surtropías" />)}</section>
  </div></main>;
}
