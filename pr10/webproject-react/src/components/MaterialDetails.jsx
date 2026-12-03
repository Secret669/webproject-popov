import { formatDate, formatDownloads } from '../utils/format.js';

export function MaterialDetails({ material }) {
  return (
    <>
      <span className="card__badge">{material.category}</span>
      {material.number && <p><strong>Практична робота №{material.number}</strong></p>}
      <p>{material.description}</p>
      <p className="hero__note">
        Додано: {formatDate(material.date)} · {formatDownloads(material.downloads)}
      </p>
    </>
  );
}
