import {Footer} from './components/Footer';
import {Navbar} from './components/Navbar';
import {
  CourseEnvironmentProvider,
  useCourseEnvironment,
} from './context/CourseEnvironmentContext';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {ModulesPage} from './pages/ModulesPage';

function CourseRouter() {
  const {currentRoute} = useCourseEnvironment();

  switch (currentRoute) {
    case 'home':
      return <HomePage />;
    case 'about':
      return <AboutPage />;
    case 'modules':
      return <ModulesPage />;
    case 'contact':
      return <ContactPage />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <CourseEnvironmentProvider>
      <div className="flex min-h-screen flex-col bg-[#FAF9F5] text-[#14243C]">
        <Navbar />
        <main className="flex-1">
          <CourseRouter />
        </main>
        <Footer />
      </div>
    </CourseEnvironmentProvider>
  );
}
