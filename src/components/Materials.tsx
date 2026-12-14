import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, Play } from "lucide-react";
import { useContent } from "../data/ContentContext";
import { safeLink, topicHref, youtubeEmbed } from "../lib/navigation";

export default function Materials() {
  const { topics } = useContent();
  const entries = topics.flatMap((topic) => topic.sections.map((section) => ({ topic, section })));
  const videos = entries.flatMap(({ topic, section }) =>
    section.video && youtubeEmbed(section.video.url) ? [{ topic, section, video: section.video }] : [],
  );
  const resources = entries.flatMap(({ topic, section }) =>
    section.links.filter((link) => safeLink(link.url)).map((link, index) => ({ topic, section, link, index })),
  );
  return (
    <div className="reading-page materials-page">
      <a className="back-link" href="#home"><ArrowLeft size={16} aria-hidden="true" /> Voltar ao início</a>
      <header className="page-heading">
        <span className="eyebrow">APRENDA NO SEU RITMO</span>
        <h1>Materiais educativos</h1>
        <p>Vídeos, cartilhas e outros materiais associados aos temas do Aninhar. Os materiais também podem ser consultados junto das orientações correspondentes.</p>
      </header>
      <section className="info-card" aria-labelledby="materials-videos">
        <h2 id="materials-videos"><Play size={20} aria-hidden="true" /> Vídeos educativos</h2>
        {videos.length ? (
          <ul className="materials-list">
            {videos.map(({ topic, section, video }) => (
              <li key={`${topic.id}/${section.id}`}>
                <span className="materials-topic">{topic.name}</span>
                <h3>{video.title}</h3>
                <div className="materials-actions">
                  <a className="text-link" href={topicHref(topic.id, section.id)}>Ver junto à orientação <ArrowRight size={15} aria-hidden="true" /></a>
                  <a className="text-link" href={video.url} target="_blank" rel="noreferrer">Assistir no YouTube <ExternalLink size={15} aria-hidden="true" /></a>
                </div>
              </li>
            ))}
          </ul>
        ) : <p>Nenhum vídeo foi disponibilizado nesta versão do guia. Consulte os temas enquanto a equipe prepara os materiais.</p>}
      </section>
      <section className="info-card" aria-labelledby="materials-resources">
        <h2 id="materials-resources"><BookOpen size={20} aria-hidden="true" /> Cartilhas e outros materiais</h2>
        {resources.length ? (
          <ul className="materials-list">
            {resources.map(({ topic, section, link, index }) => (
              <li key={`${topic.id}/${section.id}/${index}`}>
                <span className="materials-topic">{topic.name} · {section.title}</span>
                <a className="text-link" href={link.url} target="_blank" rel="noreferrer">{link.label} <ExternalLink size={15} aria-hidden="true" /></a>
                <a className="text-link" href={topicHref(topic.id, section.id)}>Ler orientação relacionada <ArrowRight size={15} aria-hidden="true" /></a>
              </li>
            ))}
          </ul>
        ) : <p>Nenhuma cartilha ou referência foi disponibilizada nesta versão do guia. Os materiais aparecerão aqui após a publicação pela equipe.</p>}
      </section>
      <aside className="care-note"><BookOpen size={20} aria-hidden="true" /><p>Os materiais têm finalidade educativa e não substituem a avaliação da equipe de saúde.</p></aside>
      <a className="secondary-button" href="#search">Buscar uma orientação <ArrowRight size={16} aria-hidden="true" /></a>
    </div>
  );
}
