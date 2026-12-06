import {useState} from 'react';
import {BookOpen} from 'lucide-react';

interface CourseImageProps {
  src: string;
  alt: string;
  className?: string;
  caption?: string;
}

export function CourseImage({src, alt, className = '', caption}: CourseImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="w-full h-full flex flex-col">
      <div className="relative w-full h-full overflow-hidden rounded-lg border border-[#14243C]/12 bg-[#F3F1EA]">
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover ${className}`}
          />
        ) : (
          <div className="flex h-full min-h-[220px] w-full flex-col items-center justify-center bg-[#14243C] p-6 text-center text-[#FAF9F5]">
            <BookOpen className="mb-3 h-8 w-8 text-[#D5B46C]" />
            <p className="max-w-xs text-xs leading-relaxed text-[#FAF9F5]/80">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2 font-serif text-xs italic text-[#14243C]/65">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
