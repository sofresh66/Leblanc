import { Link } from 'react-router-dom';
import { parseGuideText, type GuideParagraph } from '@leblanc/shared';

/** Paragraphe de guide : texte, liens internes (React Router) et liens externes. */
export function GuideText({ paragraph }: { paragraph: GuideParagraph }) {
  return (
    <>
      {parseGuideText(paragraph).map((part, index) => {
        if (!('href' in part)) return <span key={index}>{part.text}</span>;
        const className = 'font-semibold text-creuse-800 underline underline-offset-4 hover:text-creuse-900';
        return part.href.startsWith('/')
          ? <Link key={index} to={part.href} className={className}>{part.text}</Link>
          : <a key={index} href={part.href} target="_blank" rel="noopener noreferrer" className={className}>{part.text}</a>;
      })}
    </>
  );
}
