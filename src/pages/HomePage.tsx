import {ArrowRight, ExternalLink, FileText} from 'lucide-react';
import {CourseImage} from '../components/CourseImage';
import {GoogleClassroomCard} from '../components/GoogleClassroomCard';
import {useCourseEnvironment} from '../context/CourseEnvironmentContext';
import {
  COURSE_IMAGES,
  COURSE_META,
  COURSE_MODULES,
  PRIMARY_COURSE_DOCUMENTS,
} from '../data/courseData';
import {CLASSROOM_INVITE_URL, CLASSROOM_JOIN_CODE} from '../services/googleClassroom';

export function HomePage() {
  const {navigate} = useCourseEnvironment();

  return (
    <div className="bg-[#FAF9F5]">
      {/* Hero Split Section */}
      <section className="border-b border-[#14243C]/10">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#14243C]/70">
                <span className="font-mono text-[#B99345]">EDUC-240</span>
                <span aria-hidden="true">·</span>
                <span>Education and Technology</span>
                <span aria-hidden="true">·</span>
                <span>Undergraduate Course</span>
              </div>

              <h1 className="font-serif text-4xl font-semibold tracking-tight text-[#14243C] sm:text-5xl lg:leading-[1.12]">
                {COURSE_META.title}
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#14243C]/80 sm:text-lg">
                {COURSE_META.description}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('modules')}
                  className="inline-flex items-center gap-2 rounded-md bg-[#14243C] px-5 py-3 text-sm font-semibold text-[#FAF9F5] transition-colors hover:bg-[#1D3354] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>View Modules</span>
                  <ArrowRight className="h-4 w-4 text-[#D5B46C]" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="inline-flex items-center gap-2 rounded-md border border-[#14243C]/20 bg-white px-5 py-3 text-sm font-semibold text-[#14243C] transition-colors hover:bg-[#F3F1EA] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>About the Course</span>
                </button>
                <a
                  href={CLASSROOM_INVITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-[#14243C] hover:text-[#29456E] whitespace-nowrap shrink-0"
                >
                  <span>Google Classroom</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#B99345]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <CourseImage
                src={COURSE_IMAGES.heroLab}
                alt="Researchers examining clean glass microscope slides in a sunlit university forensic science laboratory."
                caption="Interdisciplinary academic inquiry combining forensic science, cognitive psychology, social studies, and law."
                className="min-h-[320px] lg:h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Course Overview Strip */}
      <section className="border-b border-[#14243C]/10 bg-[#14243C] text-[#FAF9F5]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            <div className="space-y-1">
              <p className="font-mono text-2xl font-semibold text-[#D5B46C] tabular-nums">
                4–5 Weeks
              </p>
              <p className="text-xs text-[#FAF9F5]/80">Undergraduate Digital Curriculum</p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-2xl font-semibold text-[#D5B46C] tabular-nums">
                06 Modules
              </p>
              <p className="text-xs text-[#FAF9F5]/80">Foundations through Case 001</p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-2xl font-semibold text-[#D5B46C] tabular-nums">
                04 Fields
              </p>
              <p className="text-xs text-[#FAF9F5]/80">Science, Psychology, Social Studies, Law</p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-2xl font-semibold text-[#D5B46C] tabular-nums">
                {CLASSROOM_JOIN_CODE}
              </p>
              <p className="text-xs text-[#FAF9F5]/80">Google Classroom Join Code</p>
            </div>
          </div>
        </div>
      </section>

      {/* Google Classroom Connection & Course Library */}
      <section className="border-b border-[#14243C]/10 py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="space-y-1.5">
                <p className="font-mono text-xs font-medium text-[#B99345]">
                  Connected Learning Platform
                </p>
                <h2 className="font-serif text-2xl font-semibold text-[#14243C]">
                  Google Classroom Integration
                </h2>
              </div>
              <GoogleClassroomCard />
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="space-y-1.5">
                <p className="font-mono text-xs font-medium text-[#B99345]">
                  Core Course Documents
                </p>
                <h2 className="font-serif text-2xl font-semibold text-[#14243C]">
                  Course Pack & Textbook
                </h2>
              </div>
              <div className="space-y-3">
                {PRIMARY_COURSE_DOCUMENTS.map((doc) => (
                  <a
                    key={doc.id}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3.5 rounded-lg border border-[#14243C]/12 bg-white p-4 transition-colors hover:border-[#14243C]/30"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#F3F1EA] text-[#14243C]">
                      <FileText className="h-4 w-4 text-[#B99345]" />
                    </div>
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#14243C] group-hover:text-[#29456E]">
                          {doc.title}
                        </h3>
                        <span className="font-mono text-[11px] text-[#B99345] shrink-0">
                          {doc.format}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[#14243C]/70">
                        {doc.description}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Module Headers Preview Strip */}
      <section className="border-b border-[#14243C]/10 bg-[#F3F1EA]/70 py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs font-medium text-[#B99345]">
                Curriculum Overview
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#14243C]">
                Six Learning Modules
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('modules')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14243C] hover:text-[#29456E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Open Modules Directory</span>
              <ArrowRight className="h-4 w-4 text-[#B99345]" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {COURSE_MODULES.map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => navigate('modules')}
                className="group flex flex-col justify-between rounded-lg border border-[#14243C]/12 bg-white p-5 text-left transition-colors hover:border-[#14243C]/30 cursor-pointer space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#14243C]/65">
                    <span className="font-mono font-medium text-[#B99345] tabular-nums">
                      Module {mod.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{mod.weekLabel}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#14243C] group-hover:text-[#29456E]">
                    {mod.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#14243C]/75">{mod.briefSummary}</p>
                </div>
                <div className="flex items-center gap-1.5 pt-2 text-xs font-semibold text-[#14243C]">
                  <span>View Module Details</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#B99345] transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom About & Contact Callout */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 rounded-lg border border-[#14243C]/12 bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="space-y-1.5 max-w-xl">
              <h2 className="font-serif text-2xl font-semibold text-[#14243C]">
                Need Course Background or Instructor Contact?
              </h2>
              <p className="text-sm text-[#14243C]/75">
                Review the EDUC-240 course learning objectives in About, or reach the course team
                through Contact Us.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('about')}
                className="rounded-md border border-[#14243C]/20 bg-[#FAF9F5] px-4 py-2.5 text-xs font-semibold text-[#14243C] hover:bg-[#F3F1EA] cursor-pointer"
              >
                About the Course
              </button>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="rounded-md bg-[#14243C] px-4 py-2.5 text-xs font-semibold text-[#FAF9F5] hover:bg-[#1D3354] cursor-pointer"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
