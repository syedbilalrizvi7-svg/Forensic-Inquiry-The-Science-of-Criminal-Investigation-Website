import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';
import {User} from 'firebase/auth';
import {PageRoute} from '../data/courseData';
import {
  ClassroomSnapshot,
  fetchClassroomSnapshot,
  getClassroomAccessToken,
  initClassroomAuth,
  isAuthExpiredError,
  signInToGoogleClassroom,
  signOutFromGoogleClassroom,
} from '../services/googleClassroom';

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

interface CourseEnvironmentContextValue {
  currentRoute: PageRoute;
  navigate: (route: PageRoute) => void;
  classroomUser: User | null;
  needsClassroomAuth: boolean;
  isLoggingIn: boolean;
  isSyncingClassroom: boolean;
  classroomData: ClassroomSnapshot | null;
  classroomError: string | null;
  signInClassroom: () => Promise<void>;
  refreshClassroom: () => Promise<void>;
  signOutClassroom: () => Promise<void>;
  contactSubmissions: ContactSubmission[];
  addContactSubmission: (entry: Omit<ContactSubmission, 'id' | 'submittedAt'>) => void;
}

const VALID_ROUTES: PageRoute[] = ['home', 'about', 'modules', 'contact'];

const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  about: '/about',
  modules: '/modules',
  contact: '/contact-us',
};

function parseRouteFromLocation(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash && VALID_ROUTES.includes(hash as PageRoute)) {
    return hash as PageRoute;
  }
  if (hash.startsWith('module-')) {
    return 'modules';
  }
  const pathname = window.location.pathname;
  const matchedEntry = Object.entries(ROUTE_PATHS).find(([, path]) => path === pathname);
  if (matchedEntry) {
    return matchedEntry[0] as PageRoute;
  }
  if (pathname.includes('module')) {
    return 'modules';
  }
  return 'home';
}

const CourseEnvironmentContext = createContext<CourseEnvironmentContextValue | null>(null);

export function CourseEnvironmentProvider({children}: {children: React.ReactNode}) {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() => parseRouteFromLocation());
  const [classroomUser, setClassroomUser] = useState<User | null>(null);
  const [needsClassroomAuth, setNeedsClassroomAuth] = useState<boolean>(true);
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);
  const [isSyncingClassroom, setIsSyncingClassroom] = useState<boolean>(false);
  const [classroomData, setClassroomData] = useState<ClassroomSnapshot | null>(null);
  const [classroomError, setClassroomError] = useState<string | null>(null);
  const [contactSubmissions, setContactSubmissions] = useState<ContactSubmission[]>([]);

  const syncWithToken = useCallback(async (token: string) => {
    setIsSyncingClassroom(true);
    setClassroomError(null);
    try {
      const snapshot = await fetchClassroomSnapshot(token);
      setClassroomData(snapshot);
    } catch (err) {
      if (isAuthExpiredError(err)) {
        setNeedsClassroomAuth(true);
        setClassroomData(null);
        setClassroomError('Your Google session expired. Please sign in again to refresh Classroom.');
      } else {
        setClassroomError(
          err instanceof Error ? err.message : 'Unable to sync Google Classroom right now.',
        );
      }
    } finally {
      setIsSyncingClassroom(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = initClassroomAuth(
      (user, token) => {
        setClassroomUser(user);
        setNeedsClassroomAuth(false);
        void syncWithToken(token);
      },
      () => {
        setClassroomUser(null);
        setNeedsClassroomAuth(true);
        setClassroomData(null);
      },
    );
    return unsubscribe;
  }, [syncWithToken]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(parseRouteFromLocation());
      window.scrollTo({top: 0, behavior: 'smooth'});
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const navigate = (route: PageRoute) => {
    setCurrentRoute(route);
    const targetPath = ROUTE_PATHS[route] || '/';
    try {
      window.history.pushState({route}, '', targetPath);
    } catch {
      window.location.hash = route === 'home' ? '' : route;
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const signInClassroom = async () => {
    setIsLoggingIn(true);
    setClassroomError(null);
    try {
      const result = await signInToGoogleClassroom();
      setClassroomUser(result.user);
      setNeedsClassroomAuth(false);
      await syncWithToken(result.accessToken);
    } catch (err: unknown) {
      const code = (err as {code?: string})?.code;
      if (code === 'auth/popup-closed-by-user') {
        setClassroomError('Sign-in was closed before completion.');
      } else {
        setClassroomError(
          err instanceof Error ? err.message : 'Google Sign-In could not be completed.',
        );
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const refreshClassroom = async () => {
    const token = getClassroomAccessToken();
    if (!token) {
      setNeedsClassroomAuth(true);
      return;
    }
    await syncWithToken(token);
  };

  const signOutClassroom = async () => {
    await signOutFromGoogleClassroom();
    setClassroomUser(null);
    setNeedsClassroomAuth(true);
    setClassroomData(null);
    setClassroomError(null);
  };

  const addContactSubmission = (entry: Omit<ContactSubmission, 'id' | 'submittedAt'>) => {
    setContactSubmissions((prev) => [
      {
        ...entry,
        id: `INQ-${Date.now().toString(36).toUpperCase()}`,
        submittedAt: new Date().toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
      ...prev,
    ]);
  };

  return (
    <CourseEnvironmentContext.Provider
      value={{
        currentRoute,
        navigate,
        classroomUser,
        needsClassroomAuth,
        isLoggingIn,
        isSyncingClassroom,
        classroomData,
        classroomError,
        signInClassroom,
        refreshClassroom,
        signOutClassroom,
        contactSubmissions,
        addContactSubmission,
      }}
    >
      {children}
    </CourseEnvironmentContext.Provider>
  );
}

export function useCourseEnvironment() {
  const ctx = useContext(CourseEnvironmentContext);
  if (!ctx) {
    throw new Error('useCourseEnvironment must be used within CourseEnvironmentProvider');
  }
  return ctx;
}
