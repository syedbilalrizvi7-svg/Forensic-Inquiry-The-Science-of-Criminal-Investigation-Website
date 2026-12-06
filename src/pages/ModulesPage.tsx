import {ExternalLink, FileText, Headphones} from 'lucide-react';
import {GoogleClassroomCard} from '../components/GoogleClassroomCard';
import {useCourseEnvironment} from '../context/CourseEnvironmentContext';
import {COURSE_MODULES, ModuleInfo} from '../data/courseData';
import {
  ClassroomCourseWork,
  ClassroomCourseWorkMaterial,
  getAttachmentMeta,
} from '../services/googleClassroom';

function matchClassroomItemsForModule(
  mod: ModuleInfo,
  topics: {topicId: string; name: string}[],
  materials: ClassroomCourseWorkMaterial[],
  courseWork: ClassroomCourseWork[],
) {
  const matchedTopicIds = new Set(
    topics
      .filter((t) => {
        const lower = t.name.toLowerCase();
        return mod.topicKeywords.some((kw) => lower.includes(kw));
      })
      .map((t) => t.topicId),
  );

  const matchesTextOrTopic = (title: string, topicId?: string) => {
    if (topicId && matchedTopicIds.has(topicId)) return true;
    const lower = title.toLowerCase();
    return mod.topicKeywords.some((kw) => lower.includes(kw));
  };

  return {
    materials: materials.filter((m) => matchesTextOrTopic(m.title, m.topicId)),
    courseWork: courseWork.filter((w) => matchesTextOrTopic(w.title, w.topicId)),
  };
}

export function ModulesPage() {
  const {classroomData} = useCourseEnvironment();

  const allMappedMaterialIds = new Set<string>();
  const allMappedWorkIds = new Set<string>();

  const moduleLiveMap = COURSE_MODULES.map((mod) => {
    if (!classroomData?.enrolled) {
      return {mod, materials: [] as ClassroomCourseWorkMaterial[], courseWork: [] as ClassroomCourseWork[]};
    }
    const matched = matchClassroomItemsForModule(
      mod,
      classroomData.topics,
      classroomData.materials,
      classroomData.courseWork,
    );
    matched.materials.forEach((m) => allMappedMaterialIds.add(m.id));
    matched.courseWork.forEach((w) => allMappedWorkIds.add(w.id));
    return {mod, ...matched};
  });

  const generalMaterials =
    classroomData?.enrolled
      ? classroomData.materials.filter((m) => !allMappedMaterialIds.has(m.id))
      : [];
  const generalWork =
    classroomData?.enrolled
      ? classroomData.courseWork.filter((w) => !allMappedWorkIds.has(w.id))
      : [];

  return (
    <div className="bg-[#FAF9F5]">
      <section className="border-b border-[#14243C]/10 bg-[#14243C] text-[#FAF9F5]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-[#D5B46C]">Course Modules · Weeks 1–4/5</p>
          <h1 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl max-w-3xl">
            Module Information & Course Materials
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF9F5]/80 sm:text-base">
            Explore concise academic summaries for all six Forensic Inquiry modules alongside
            attached readings, interactive exercises, and live Google Classroom materials.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        {/* Google Classroom Sync Strip */}
        <GoogleClassroomCard compact />

        {/* Six Modules with Information Headers & Brief Info */}
        <div className="space-y-8">
          {moduleLiveMap.map(({mod, materials, courseWork}) => (
            <article
              key={mod.id}
              id={mod.id}
              className="overflow-hidden rounded-lg border border-[#14243C]/14 bg-white"
            >
              {/* Module Information Header Band */}
              <div className="border-b border-[#14243C]/10 bg-[#F3F1EA]/70 px-6 py-5 sm:px-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#14243C]/70">
                      <span className="font-mono font-semibold text-[#B99345] tabular-nums">
                        Module {mod.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.weekLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.disciplines.join(' / ')}</span>
                    </div>
                    <h2 className="font-serif text-2xl font-semibold text-[#14243C] sm:text-[26px]">
                      {mod.title}
                    </h2>
                    <p className="text-xs font-medium tracking-wide text-[#14243C]/65">
                      {mod.headerTag}
                    </p>
                  </div>
                </div>
              </div>

              {/* Brief Module Content + Image + Resources */}
              <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-4">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-md border border-[#14243C]/10 bg-[#F3F1EA]">
                    <img
                      src={mod.image}
                      alt={mod.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-5">
                  <p className="text-sm leading-relaxed text-[#14243C]/85 sm:text-base">
                    {mod.briefSummary}
                  </p>

                  <ul className="space-y-2 border-t border-[#14243C]/10 pt-4">
                    {mod.keyHighlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#14243C]/75 sm:text-sm"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B99345]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Attached Course Resources */}
                  <div className="border-t border-[#14243C]/10 pt-4 space-y-2.5">
                    <h3 className="text-xs font-semibold tracking-wide text-[#14243C]/70">
                      Module Resources
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {mod.resources.map((res) => (
                        <a
                          key={res.id}
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={res.description}
                          className="inline-flex items-center gap-2 rounded-md border border-[#14243C]/18 bg-[#FAF9F5] px-3.5 py-2 text-xs font-medium text-[#14243C] transition-colors hover:border-[#14243C]/35 hover:bg-[#F3F1EA]"
                        >
                          {res.format === 'Interactive HTML' ? (
                            <Headphones className="h-3.5 w-3.5 text-[#B99345]" />
                          ) : (
                            <FileText className="h-3.5 w-3.5 text-[#B99345]" />
                          )}
                          <span>{res.title}</span>
                          <span className="font-mono text-[10px] text-[#14243C]/55">
                            {res.format}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Live Google Classroom Items matched to this module */}
                  {(materials.length > 0 || courseWork.length > 0) && (
                    <div className="border-t border-[#14243C]/10 pt-4 space-y-2.5">
                      <h3 className="text-xs font-semibold tracking-wide text-[#B99345]">
                        Synced from Google Classroom
                      </h3>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {materials.map((item) => (
                          <div
                            key={item.id}
                            className="rounded-md border border-[#14243C]/10 bg-[#FAF9F5] p-3 text-xs space-y-1.5"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="font-semibold text-[#14243C]">{item.title}</span>
                              <span className="font-mono text-[10px] text-[#B99345] shrink-0">
                                Material
                              </span>
                            </div>
                            {item.materials?.map((att, idx) => {
                              const meta = getAttachmentMeta(att);
                              if (!meta) return null;
                              return (
                                <a
                                  key={`${item.id}-${idx}`}
                                  href={meta.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[#14243C]/80 underline hover:text-[#14243C] mr-3"
                                >
                                  <span>{meta.title}</span>
                                  <ExternalLink className="h-3 w-3 text-[#B99345]" />
                                </a>
                              );
                            })}
                          </div>
                        ))}
                        {courseWork.map((work) => (
                          <div
                            key={work.id}
                            className="rounded-md border border-[#14243C]/10 bg-[#FAF9F5] p-3 text-xs space-y-1.5"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="font-semibold text-[#14243C]">{work.title}</span>
                              <span className="font-mono text-[10px] text-[#B99345] shrink-0">
                                Assignment
                              </span>
                            </div>
                            {work.alternateLink && (
                              <a
                                href={work.alternateLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[#14243C]/80 underline hover:text-[#14243C]"
                              >
                                <span>Open in Classroom</span>
                                <ExternalLink className="h-3 w-3 text-[#B99345]" />
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Uncategorized Google Classroom Items (if any) */}
        {(generalMaterials.length > 0 || generalWork.length > 0) && (
          <div className="rounded-lg border border-[#14243C]/14 bg-white p-6 space-y-4">
            <h2 className="font-serif text-xl font-semibold text-[#14243C]">
              Additional Google Classroom Materials & Assignments
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {generalMaterials.map((item) => (
                <a
                  key={item.id}
                  href={item.alternateLink || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border border-[#14243C]/12 bg-[#FAF9F5] p-4 text-xs hover:border-[#14243C]/30 space-y-1"
                >
                  <p className="font-mono text-[10px] text-[#B99345]">Material</p>
                  <p className="font-semibold text-[#14243C]">{item.title}</p>
                </a>
              ))}
              {generalWork.map((work) => (
                <a
                  key={work.id}
                  href={work.alternateLink || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border border-[#14243C]/12 bg-[#FAF9F5] p-4 text-xs hover:border-[#14243C]/30 space-y-1"
                >
                  <p className="font-mono text-[10px] text-[#B99345]">Assignment</p>
                  <p className="font-semibold text-[#14243C]">{work.title}</p>
                </a>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
