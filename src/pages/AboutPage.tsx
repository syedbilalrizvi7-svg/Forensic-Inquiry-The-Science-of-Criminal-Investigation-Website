import {ArrowRight, ExternalLink} from 'lucide-react';
import {CourseImage} from '../components/CourseImage';
import {useCourseEnvironment} from '../context/CourseEnvironmentContext';
import {
  COURSE_IMAGES,
  COURSE_META,
  LEARNING_OBJECTIVES,
  WEEKLY_PROGRESSION,
} from '../data/courseData';
import {CLASSROOM_INVITE_URL, CLASSROOM_JOIN_CODE} from '../services/googleClassroom';

export function AboutPage() {
  const {navigate} = useCourseEnvironment();

  return (
    <div className="bg-[#FAF9F5]">
      <section className="border-b border-[#14243C]/10 bg-[#14243C] text-[#FAF9F5]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-[#D5B46C]">About the Course</p>
          <h1 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl max-w-3xl">
            {COURSE_META.title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF9F5]/80 sm:text-base">
            {COURSE_META.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-10">
            {/* Academic Context */}
            <div className="space-y-3">
              <h2 className="font-serif text-2xl font-semibold text-[#14243C]">
                Course Purpose & Interdisciplinary Scope
              </h2>
              <p className="text-sm leading-relaxed text-[#14243C]/80 sm:text-base">
                Developed for <strong>Education-240</strong>, this course bridges Science,
                Psychology, Social Studies, and Law for undergraduate learners across disciplines.
                Rather than sensationalized crime tropes, students work through fictional case
                materials, scientific quality standards (NIST OSAC), cognitive witness memory
                research (National Research Council, 2014), and constitutional due process to form
                evidence-based conclusions while recognizing uncertainty and ethics.
              </p>
            </div>

            <div className="h-px bg-[#14243C]/10" />

            {/* Eight Learning Objectives */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#14243C]">
                Learning Objectives
              </h2>
              <p className="text-sm text-[#14243C]/75">
                By the end of this course, students will be able to:
              </p>
              <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {LEARNING_OBJECTIVES.map((obj, idx) => (
                  <li
                    key={obj}
                    className="flex items-start gap-3 rounded-lg border border-[#14243C]/12 bg-white p-4 text-xs leading-relaxed text-[#14243C]/85"
                  >
                    <span className="font-mono font-semibold text-[#B99345] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="h-px bg-[#14243C]/10" />

            {/* 4-Stage Weekly Progression */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#14243C]">
                4-Stage Weekly Progression
              </h2>
              <div className="space-y-3">
                {WEEKLY_PROGRESSION.map((stage) => (
                  <div
                    key={stage.week}
                    className="rounded-lg border border-[#14243C]/12 bg-white p-5 space-y-2"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-[#B99345]">{stage.week}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#14243C]/70">{stage.modules}</span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#14243C]">
                      {stage.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#14243C]/75">
                      <strong>Resources:</strong> {stage.resources}
                    </p>
                    <p className="text-xs leading-relaxed text-[#14243C]/75">
                      <strong>Assessment:</strong> {stage.assessment}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-px bg-[#14243C]/10" />

            {/* Teacher & Student Guidelines */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-lg border border-[#14243C]/12 bg-white p-5 space-y-2">
                <h3 className="text-sm font-semibold text-[#14243C]">
                  Guide for the Instructor
                </h3>
                <p className="text-xs leading-relaxed text-[#14243C]/75">
                  The instructor introduces each module, shares verified resources via Google
                  Classroom, facilitates class discussions, and provides constructive feedback. All
                  case scenarios remain fictional and academically appropriate.
                </p>
              </div>
              <div className="rounded-lg border border-[#14243C]/12 bg-white p-5 space-y-2">
                <h3 className="text-sm font-semibold text-[#14243C]">
                  Guide for Students
                </h3>
                <p className="text-xs leading-relaxed text-[#14243C]/75">
                  Students complete modules in sequence, engage with readings and audio/interactive
                  tasks, participate respectfully in discussions, and rely on observed evidence and
                  logical reasoning rather than assumptions.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('modules')}
                className="inline-flex items-center gap-2 rounded-md bg-[#14243C] px-5 py-2.5 text-xs font-semibold text-[#FAF9F5] hover:bg-[#1D3354] cursor-pointer"
              >
                <span>Browse All 6 Modules</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#D5B46C]" />
              </button>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="inline-flex items-center gap-2 rounded-md border border-[#14243C]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#14243C] hover:bg-[#F3F1EA] cursor-pointer"
              >
                <span>Contact Us</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <CourseImage
              src={COURSE_IMAGES.lawJustice}
              alt="Student studying legal volumes beneath a brass reading lamp in a university library."
              caption="Academic rigor across scientific inquiry, psychological research, and legal ethics."
            />

            <div className="rounded-lg border border-[#14243C]/12 bg-white p-6 space-y-3">
              <p className="font-mono text-xs text-[#B99345]">Course Specification</p>
              <dl className="divide-y divide-[#14243C]/10 text-xs">
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#14243C]/65">Course</dt>
                  <dd className="font-medium text-[#14243C] text-right">
                    {COURSE_META.courseCode}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#14243C]/65">Level</dt>
                  <dd className="font-medium text-[#14243C] text-right">{COURSE_META.level}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#14243C]/65">Duration</dt>
                  <dd className="font-medium text-[#14243C] text-right tabular-nums">
                    {COURSE_META.duration}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#14243C]/65">Prepared By</dt>
                  <dd className="font-medium text-[#14243C] text-right">
                    Amna Naeem & Syed Bilal Hussain Rizvi
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#14243C]/65">Submitted To</dt>
                  <dd className="font-medium text-[#14243C] text-right">
                    {COURSE_META.submittedTo}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#14243C]/65">Google Classroom</dt>
                  <dd className="text-right">
                    <a
                      href={CLASSROOM_INVITE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono font-medium text-[#14243C] underline hover:text-[#29456E]"
                    >
                      <span>{CLASSROOM_JOIN_CODE}</span>
                      <ExternalLink className="h-3 w-3 text-[#B99345]" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
