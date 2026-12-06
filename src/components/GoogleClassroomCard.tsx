import {useState} from 'react';
import {Check, Copy, ExternalLink, LogOut, RefreshCw} from 'lucide-react';
import {useCourseEnvironment} from '../context/CourseEnvironmentContext';
import {
  CLASSROOM_INVITE_URL,
  CLASSROOM_JOIN_CODE,
  getAttachmentMeta,
} from '../services/googleClassroom';
import {GoogleSignInButton} from './GoogleSignInButton';

interface GoogleClassroomCardProps {
  compact?: boolean;
}

export function GoogleClassroomCard({compact = false}: GoogleClassroomCardProps) {
  const {
    classroomUser,
    needsClassroomAuth,
    isLoggingIn,
    isSyncingClassroom,
    classroomData,
    classroomError,
    signInClassroom,
    refreshClassroom,
    signOutClassroom,
  } = useCourseEnvironment();

  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(CLASSROOM_JOIN_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <div className="rounded-lg border border-[#14243C]/14 bg-white p-6 space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#14243C]/65">
            <span className="font-mono font-medium text-[#B99345]">Google Classroom</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">Class Code: {CLASSROOM_JOIN_CODE}</span>
          </div>
          <h3 className="font-serif text-xl font-semibold text-[#14243C]">
            {classroomData?.course?.name || 'Forensic Inquiry Classroom Hub'}
          </h3>
          {classroomData?.course?.section && (
            <p className="text-xs text-[#14243C]/70">{classroomData.course.section}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#14243C]/18 bg-[#FAF9F5] px-3 py-2 text-xs font-medium text-[#14243C] hover:bg-[#F3F1EA] cursor-pointer"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-700" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-[#B99345]" />
            )}
            <span>{copied ? 'Code Copied' : `Copy Code (${CLASSROOM_JOIN_CODE})`}</span>
          </button>

          <a
            href={classroomData?.course?.alternateLink || CLASSROOM_INVITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#14243C] px-3.5 py-2 text-xs font-semibold text-[#FAF9F5] hover:bg-[#1D3354]"
          >
            <span>Open Classroom</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#D5B46C]" />
          </a>
        </div>
      </div>

      {/* Auth / Live Sync Controls */}
      {needsClassroomAuth ? (
        <div className="flex flex-col gap-4 rounded-md border border-[#14243C]/10 bg-[#FAF9F5] p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-[#14243C]/80 max-w-xl">
            Sign in with your enrolled Google account to load live course topics, classwork
            materials, assignments, and announcements directly from Google Classroom.
          </p>
          <div className="shrink-0">
            <GoogleSignInButton
              onClick={signInClassroom}
              disabled={isLoggingIn}
              label={isLoggingIn ? 'Signing in...' : 'Sign in with Google'}
            />
          </div>
        </div>
      ) : (
        <div className="space-y-4 border-t border-[#14243C]/10 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="text-[#14243C]/75">
              Signed in as{' '}
              <span className="font-semibold text-[#14243C]">
                {classroomUser?.displayName || classroomUser?.email}
              </span>
              {classroomData?.syncedAt && (
                <>
                  {' '}
                  <span aria-hidden="true">·</span> Synced {classroomData.syncedAt}
                </>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={refreshClassroom}
                disabled={isSyncingClassroom}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#14243C]/15 bg-[#FAF9F5] px-3 py-1.5 text-xs font-medium text-[#14243C] hover:bg-[#F3F1EA] disabled:opacity-50 cursor-pointer"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 text-[#B99345] ${isSyncingClassroom ? 'animate-spin' : ''}`}
                />
                <span>{isSyncingClassroom ? 'Syncing...' : 'Refresh'}</span>
              </button>
              <button
                type="button"
                onClick={signOutClassroom}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#14243C]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#14243C]/75 hover:bg-[#F3F1EA] hover:text-[#14243C] cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {classroomError && (
            <p className="rounded-md border border-amber-700/20 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950">
              {classroomError}
            </p>
          )}

          {classroomData && !classroomData.enrolled && (
            <div className="rounded-md border border-[#D5B46C]/40 bg-[#FAF9F5] p-4 space-y-2 text-xs text-[#14243C]/80">
              <p>{classroomData.notice}</p>
              <p>
                Join using{' '}
                <a
                  href={CLASSROOM_INVITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#14243C] underline"
                >
                  this Classroom invite link
                </a>{' '}
                (Code: <span className="font-mono font-semibold">{CLASSROOM_JOIN_CODE}</span>), then
                click Refresh.
              </p>
            </div>
          )}

          {classroomData?.enrolled && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
                <div className="rounded-md bg-[#FAF9F5] px-3 py-2.5 border border-[#14243C]/8">
                  <p className="font-mono text-base font-semibold text-[#14243C] tabular-nums">
                    {classroomData.topics.length}
                  </p>
                  <p className="text-[#14243C]/65">Topics</p>
                </div>
                <div className="rounded-md bg-[#FAF9F5] px-3 py-2.5 border border-[#14243C]/8">
                  <p className="font-mono text-base font-semibold text-[#14243C] tabular-nums">
                    {classroomData.materials.length}
                  </p>
                  <p className="text-[#14243C]/65">Materials</p>
                </div>
                <div className="rounded-md bg-[#FAF9F5] px-3 py-2.5 border border-[#14243C]/8">
                  <p className="font-mono text-base font-semibold text-[#14243C] tabular-nums">
                    {classroomData.courseWork.length}
                  </p>
                  <p className="text-[#14243C]/65">Assignments</p>
                </div>
                <div className="rounded-md bg-[#FAF9F5] px-3 py-2.5 border border-[#14243C]/8">
                  <p className="font-mono text-base font-semibold text-[#14243C] tabular-nums">
                    {classroomData.announcements.length}
                  </p>
                  <p className="text-[#14243C]/65">Announcements</p>
                </div>
              </div>

              {!compact && classroomData.announcements.length > 0 && (
                <div className="space-y-2.5">
                  <h4 className="text-xs font-semibold tracking-wide text-[#14243C]/70">
                    Recent Classroom Announcements
                  </h4>
                  <div className="space-y-2">
                    {classroomData.announcements.slice(0, 3).map((ann) => (
                      <div
                        key={ann.id}
                        className="rounded-md border border-[#14243C]/10 bg-[#FAF9F5] p-3.5 text-xs space-y-2"
                      >
                        <p className="leading-relaxed text-[#14243C]/85 whitespace-pre-line">
                          {ann.text}
                        </p>
                        {ann.materials && ann.materials.length > 0 && (
                          <div className="flex flex-wrap gap-3 pt-1">
                            {ann.materials.map((m, idx) => {
                              const meta = getAttachmentMeta(m);
                              if (!meta) return null;
                              return (
                                <a
                                  key={`${ann.id}-${idx}`}
                                  href={meta.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-medium text-[#14243C] underline hover:text-[#29456E]"
                                >
                                  <span>{meta.title}</span>
                                  <ExternalLink className="h-3 w-3 text-[#B99345]" />
                                </a>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
