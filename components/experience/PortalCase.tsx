import type {Lang} from '@/lib/experience/content';

const microsoft = 'https://news.microsoft.com/source/emea/2025/06/microsoft-a-vivatech-2025-accelerer-la-transformation-des-entreprises-grace-aux-agents-ia/?lang=fr';

export default function PortalCase({lang}:{lang:Lang}) {
  const fr = lang === 'fr';
  return (
    <section id="vivatech" className="seo-faq section-pad portal-case" aria-labelledby="case-title">
      <div>
        <p className="eyebrow">{fr?'PARIS · JUIN 2025':'PARIS · JUNE 2025'}</p>
        <h2 id="case-title">{fr?'Portal sur le stand Microsoft à VivaTech':'Portal at Microsoft’s VivaTech stand'}</h2>
      </div>
      <div>
        <p>{fr
          ? 'À VivaTech Paris, les visiteurs du stand Microsoft scannaient un QR code pour décrire une idée sur leur téléphone. Sur grand écran, leurs mots devenaient des images en direct. Obvious avait conçu pour Portal un univers visuel accordé au stand.'
          : 'At VivaTech Paris, visitors scanned a QR code at the Microsoft stand and typed an idea on their phones. Their words became live visuals on a large screen. Obvious designed a visual style for Portal to match the stand.'}</p>
        <p>{fr
          ? 'Pour votre salon, où les visiteurs pourront-ils s’arrêter et voir leur contribution ? Le choix de l’écran et du point de participation commence par là.'
          : 'At your own trade show, where can visitors pause and see what they have created? Start there when planning where to put the screen and how people will take part.'}</p>
        <ul>
          <li><a href={microsoft}>{fr?'L’annonce de Microsoft':'Microsoft’s announcement (in French)'} ↗</a></li>
          <li><a href={`https://ifdigital.institutfrancais.com/${lang}/creation/portal`}>{fr?'Portal sur le site de l’Institut français':'Portal on IFdigital'} ↗</a></li>
          <li><a href="https://www.portal-art.com/projects/booth-experience">{fr?'Le projet en images (en anglais)':'See the stand installation'} ↗</a></li>
        </ul>
      </div>
    </section>
  );
}
