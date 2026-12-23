import { motion } from 'framer-motion';
import { TextLink } from './TextLink';
import { revealEase } from './Reveal';
import type { Entry } from '../types/portfolio';

type EntryListProps = {
  title: string;
  entries: Entry[];
  headingLevel?: 'h1' | 'h2';
  singleLine?: boolean;
  /** Seconds before this list starts revealing. */
  delay?: number;
};

const STAGGER = 0.035;
const MAX_STAGGER = 0.3;

export function EntryList({ title, entries, headingLevel = 'h2', singleLine = false, delay = 0.1 }: EntryListProps) {
  const headingId = `${title.replace(/\s+/g, '-')}-heading`;
  const Heading = headingLevel === 'h1' ? motion.h1 : motion.h2;

  return (
    <section aria-labelledby={headingId}>
      <Heading
        id={headingId}
        className="mb-2.5 text-center text-[15.5px] font-normal text-ink md:text-left"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay, ease: revealEase }}>

        <span className="border-b border-dotted border-faint/70 pb-px">{title}</span>
      </Heading>
      <ul className="space-y-4 md:space-y-1">
        {entries.map((entry, i) =>
        <motion.li
          key={entry.key}
          className={`flex flex-col items-center text-center md:grid md:gap-x-4 md:text-left ${singleLine ? 'md:grid-cols-[235px_minmax(0,1fr)_auto]' : 'md:grid-cols-[190px_minmax(0,1fr)_auto]'}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: delay + 0.04 + Math.min(i * STAGGER, MAX_STAGGER), ease: revealEase }}>

            {entry.href ?
          <TextLink href={entry.href} className="md:justify-self-start">
                {entry.primary}
              </TextLink> :

          <span className={`text-ink ${singleLine ? 'md:whitespace-nowrap' : ''}`}>{entry.primary}</span>
          }
            <span className={`min-w-0 text-faint md:col-start-2 md:row-start-1 ${singleLine ? 'md:whitespace-nowrap' : ''}`}>{entry.secondary}</span>
            <span className="whitespace-nowrap tabular-nums text-faint md:col-start-3 md:row-start-1 md:text-right">{entry.meta}</span>
          </motion.li>
        )}
      </ul>
    </section>);

}
