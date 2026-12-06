import {getApp, getApps, initializeApp} from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

export const CLASSROOM_COURSE_ID = '902344018719';
export const CLASSROOM_JOIN_CODE = 'sfdxv3k5';
export const CLASSROOM_INVITE_URL =
  'https://classroom.google.com/c/OTAyMzQ0MDE4NzE5?cjc=sfdxv3k5';

export const CLASSROOM_SCOPES = [
  'https://www.googleapis.com/auth/classroom.courses.readonly',
  'https://www.googleapis.com/auth/classroom.topics.readonly',
  'https://www.googleapis.com/auth/classroom.courseworkmaterials.readonly',
  'https://www.googleapis.com/auth/classroom.coursework.me.readonly',
  'https://www.googleapis.com/auth/classroom.announcements.readonly',
];

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
for (const scope of CLASSROOM_SCOPES) {
  provider.addScope(scope);
}
provider.setCustomParameters({prompt: 'select_account'});

// Access token is cached strictly in memory (never in localStorage or sessionStorage).
let isSigningIn = false;
let cachedAccessToken: string | null = null;

export function initClassroomAuth(
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthRequired?: () => void,
) {
  return onAuthStateChanged(auth, (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        onAuthSuccess?.(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        onAuthRequired?.();
      }
    } else {
      cachedAccessToken = null;
      onAuthRequired?.();
    }
  });
}

export async function signInToGoogleClassroom(): Promise<{
  user: User;
  accessToken: string;
}> {
  isSigningIn = true;
  try {
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Could not obtain a Google Classroom access token.');
    }
    cachedAccessToken = credential.accessToken;
    return {user: result.user, accessToken: cachedAccessToken};
  } finally {
    isSigningIn = false;
  }
}

export function getClassroomAccessToken(): string | null {
  return cachedAccessToken;
}

export async function signOutFromGoogleClassroom(): Promise<void> {
  await auth.signOut();
  cachedAccessToken = null;
}

export interface ClassroomCourse {
  id: string;
  name: string;
  section?: string;
  descriptionHeading?: string;
  description?: string;
  room?: string;
  courseState?: string;
  alternateLink?: string;
  enrollmentCode?: string;
}

export interface ClassroomTopic {
  courseId: string;
  topicId: string;
  name: string;
  updateTime?: string;
}

export interface ClassroomMaterialAttachment {
  driveFile?: {
    driveFile?: {
      id?: string;
      title?: string;
      alternateLink?: string;
      thumbnailUrl?: string;
    };
  };
  youtubeVideo?: {
    id?: string;
    title?: string;
    alternateLink?: string;
  };
  link?: {
    url?: string;
    title?: string;
    thumbnailUrl?: string;
  };
  form?: {
    formUrl?: string;
    title?: string;
    thumbnailUrl?: string;
  };
}

export interface ClassroomCourseWorkMaterial {
  id: string;
  title: string;
  description?: string;
  topicId?: string;
  state?: string;
  alternateLink?: string;
  creationTime?: string;
  updateTime?: string;
  materials?: ClassroomMaterialAttachment[];
}

export interface ClassroomCourseWork {
  id: string;
  title: string;
  description?: string;
  topicId?: string;
  state?: string;
  workType?: string;
  maxPoints?: number;
  alternateLink?: string;
  creationTime?: string;
  updateTime?: string;
  dueDate?: {year: number; month: number; day: number};
  materials?: ClassroomMaterialAttachment[];
}

export interface ClassroomAnnouncement {
  id: string;
  text: string;
  state?: string;
  alternateLink?: string;
  creationTime?: string;
  updateTime?: string;
  materials?: ClassroomMaterialAttachment[];
}

export interface ClassroomSnapshot {
  enrolled: boolean;
  course: ClassroomCourse | null;
  topics: ClassroomTopic[];
  materials: ClassroomCourseWorkMaterial[];
  courseWork: ClassroomCourseWork[];
  announcements: ClassroomAnnouncement[];
  otherCourses: ClassroomCourse[];
  syncedAt: string;
  notice?: string;
}

class AuthExpiredError extends Error {
  constructor() {
    super('AUTH_EXPIRED');
    this.name = 'AuthExpiredError';
  }
}

async function classroomGet<T>(url: string, accessToken: string): Promise<{
  ok: boolean;
  status: number;
  data: T | null;
}> {
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (res.status === 401) {
    cachedAccessToken = null;
    throw new AuthExpiredError();
  }

  if (!res.ok) {
    return {ok: false, status: res.status, data: null};
  }

  const data = (await res.json()) as T;
  return {ok: true, status: res.status, data};
}

export async function fetchClassroomSnapshot(
  accessToken: string,
): Promise<ClassroomSnapshot> {
  const baseUrl = 'https://classroom.googleapis.com/v1';
  const syncedAt = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const targetRes = await classroomGet<ClassroomCourse>(
    `${baseUrl}/courses/${CLASSROOM_COURSE_ID}`,
    accessToken,
  );

  if (!targetRes.ok || !targetRes.data) {
    const listRes = await classroomGet<{courses?: ClassroomCourse[]}>(
      `${baseUrl}/courses?courseStates=ACTIVE`,
      accessToken,
    );

    const otherCourses = listRes.data?.courses ?? [];
    const matchedFromList = otherCourses.find(
      (c) =>
        c.id === CLASSROOM_COURSE_ID ||
        c.enrollmentCode === CLASSROOM_JOIN_CODE ||
        c.alternateLink?.includes('OTAyMzQ0MDE4NzE5'),
    );

    if (!matchedFromList) {
      return {
        enrolled: false,
        course: null,
        topics: [],
        materials: [],
        courseWork: [],
        announcements: [],
        otherCourses,
        syncedAt,
        notice:
          targetRes.status === 403 || targetRes.status === 404
            ? `This Google account is not yet a member of Forensic Inquiry (Class Code: ${CLASSROOM_JOIN_CODE}). Join the class in Google Classroom and click Refresh.`
            : 'Unable to load the target Google Classroom course with this account.',
      };
    }

    return loadCourseDetails(matchedFromList, otherCourses, accessToken, syncedAt);
  }

  return loadCourseDetails(targetRes.data, [], accessToken, syncedAt);
}

async function loadCourseDetails(
  course: ClassroomCourse,
  otherCourses: ClassroomCourse[],
  accessToken: string,
  syncedAt: string,
): Promise<ClassroomSnapshot> {
  const baseUrl = `https://classroom.googleapis.com/v1/courses/${course.id}`;

  const [topicsRes, materialsRes, workRes, announcementsRes] = await Promise.all([
    classroomGet<{topic?: ClassroomTopic[]}>(`${baseUrl}/topics?pageSize=50`, accessToken),
    classroomGet<{courseWorkMaterial?: ClassroomCourseWorkMaterial[]}>(
      `${baseUrl}/courseWorkMaterials?pageSize=50`,
      accessToken,
    ),
    classroomGet<{courseWork?: ClassroomCourseWork[]}>(
      `${baseUrl}/courseWork?pageSize=50`,
      accessToken,
    ),
    classroomGet<{announcements?: ClassroomAnnouncement[]}>(
      `${baseUrl}/announcements?pageSize=20`,
      accessToken,
    ),
  ]);

  return {
    enrolled: true,
    course,
    topics: topicsRes.data?.topic ?? [],
    materials: materialsRes.data?.courseWorkMaterial ?? [],
    courseWork: workRes.data?.courseWork ?? [],
    announcements: announcementsRes.data?.announcements ?? [],
    otherCourses,
    syncedAt,
  };
}

export function isAuthExpiredError(err: unknown): boolean {
  return err instanceof AuthExpiredError || (err instanceof Error && err.message === 'AUTH_EXPIRED');
}

export function getAttachmentMeta(att: ClassroomMaterialAttachment): {
  title: string;
  url: string;
  kind: 'Drive File' | 'Video' | 'Link' | 'Form';
} | null {
  if (att.driveFile?.driveFile?.alternateLink) {
    return {
      title: att.driveFile.driveFile.title || 'Google Drive Material',
      url: att.driveFile.driveFile.alternateLink,
      kind: 'Drive File',
    };
  }
  if (att.youtubeVideo?.alternateLink) {
    return {
      title: att.youtubeVideo.title || 'Video Resource',
      url: att.youtubeVideo.alternateLink,
      kind: 'Video',
    };
  }
  if (att.link?.url) {
    return {
      title: att.link.title || att.link.url,
      url: att.link.url,
      kind: 'Link',
    };
  }
  if (att.form?.formUrl) {
    return {
      title: att.form.title || 'Google Form',
      url: att.form.formUrl,
      kind: 'Form',
    };
  }
  return null;
}
