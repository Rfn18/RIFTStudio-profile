import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionProps {
  items: {
    question: string;
    answer: string;
  }[];
}

export default function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={index} className="border-b border-border last:border-b-0">
          <button
            onClick={() => toggleItem(index)}
            className="w-full py-16 flex items-center justify-between gap-16 text-left transition-colors hover:text-primary-text"
            aria-expanded={openIndex === index}
          >
            <span className="font-semibold">{item.question}</span>
            <ChevronDown
              className={`w-5 h-5 flex-shrink-0 transition-transform ${
                openIndex === index ? 'rotate-180' : ''
              }`}
            />
          </button>
          <div
            className={`overflow-hidden transition-all ${
              openIndex === index ? 'max-h-96 pb-16' : 'max-h-0'
            }`}
          >
            <p className="text-text-muted text-sm">{item.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
