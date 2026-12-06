import {ExternalLink} from 'lucide-react';
import {useCourseEnvironment} from '../context/CourseEnvironmentContext';
import {COURSE_META, COURSE_MODULES, PageRoute} from '../data/courseData';
import {CLASSROOM_INVITE_URL, CLASSROOM_JOIN_CODE} from '../services/googleClassroom';

export function Footer() {
  const {navigate} = useCourseEnvironment();

  const primaryLinks: {route: PageRoute; label: string}[] = [
    {route: 'home', label: 'Home'},
    {route: 'about', label: 'About'},
    {route: 'modules', label: 'Modules'},
    {route: 'contact', label: 'Contact Us'},
  ];

  return (
    <footer className="border-t border-[#D5B46C]/30 bg-[#14243C] text-[#FAF9F5]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Course Identity */}
          <div className="md:col-span-5 space-y-4">
            <p className="font-mono text-xs tracking-wider text-[#D5B46C]">
              {COURSE_META.courseCode}
            </p>
            <h2 className="font-serif text-2xl font-medium text-[#FAF9F5]">
              {COURSE_META.title}
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#FAF9F5]/75">
              {COURSE_META.description}
            </p>
            <a
              href={CLASSROOM_INVITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D5B46C] hover:underline"
            >
              <span>Google Classroom (Code: {CLASSROOM_JOIN_CODE})</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Website Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#D5B46C]">
              Navigation
            </h3>
            <ul className="space-y-2">
              {primaryLinks.map((item) => (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => navigate(item.route)}
                    className="text-sm text-[#FAF9F5]/80 transition-colors hover:text-[#D5B46C] text-left cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Learning Modules */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#D5B46C]">
              Course Modules (01–06)
            </h3>
            <ul className="space-y-2">
              {COURSE_MODULES.map((mod) => (
                <li key={mod.id}>
                  <button
                    type="button"
                    onClick={() => navigate('modules')}
                    className="flex items-baseline gap-2.5 text-sm text-[#FAF9F5]/80 transition-colors hover:text-[#D5B46C] text-left cursor-pointer"
                  >
                    <span className="font-mono text-xs text-[#D5B46C] tabular-nums">
                      {mod.number}
                    </span>
                    <span>{mod.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#FAF9F5]/12 pt-6 text-xs text-[#FAF9F5]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Prepared by {COURSE_META.authors} · Submitted to {COURSE_META.submittedTo}
          </p>
          <p>Non-commercial undergraduate academic learning platform.</p>
        </div>
      </div>
    </footer>
  );
}
