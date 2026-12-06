export type PageRoute = 'home' | 'about' | 'modules' | 'contact';

export interface CourseDocumentLink {
  id: string;
  title: string;
  format: 'PDF' | 'Interactive HTML';
  url: string;
  description: string;
}

export interface ModuleInfo {
  id: 'module-1' | 'module-2' | 'module-3' | 'module-4' | 'module-5' | 'module-6';
  number: string;
  title: string;
  headerTag: string;
  weekLabel: string;
  disciplines: string[];
  image: string;
  imageAlt: string;
  briefSummary: string;
  keyHighlights: string[];
  topicKeywords: string[];
  resources: CourseDocumentLink[];
}

export const COURSE_IMAGES = {
  heroLab: '/src/assets/images/hero_forensic_lab_1796500166244.jpg',
  evidenceArchive: '/src/assets/images/module_evidence_archive_1796500167244.jpg',
  fingerprintAnalysis: '/src/assets/images/module_fingerprint_analysis_1796500167202.jpg',
  psychologyStudy: '/src/assets/images/module_psychology_study_1796500168376.jpg',
  lawJustice: '/src/assets/images/module_law_justice_1796500168245.jpg',
  caseResearchFile: '/src/assets/images/case_research_file_1796500168725.jpg',
};

export const COURSE_META = {
  title: 'Forensic Inquiry: The Science of Criminal Investigation',
  courseCode: 'EDUC-240 · Education and Technology',
  level: 'Undergraduate (All Disciplines)',
  duration: '4–5 Weeks',
  format: 'Digital Interdisciplinary Course',
  authors: 'Amna Naeem (291224525) & Syed Bilal Hussain Rizvi (281204995)',
  submittedTo: 'Miss Aqdus Aslam',
  description:
    'An introductory technology-supported undergraduate course designed to introduce students to criminal investigations through fictional case studies, forensic science concepts, cognitive psychology, and legal scenarios.',
};

export const PRIMARY_COURSE_DOCUMENTS: CourseDocumentLink[] = [
  {
    id: 'course-outline',
    title: 'Course Outline & Weekly Progression',
    format: 'PDF',
    url: '/assets/aistudio/Outline_7ba3317f.pdf',
    description:
      'Official EDUC-240 course specification, eight learning objectives, 4-stage weekly progression, and teacher/student guides.',
  },
  {
    id: 'course-textbook',
    title: 'Forensic Inquiry Illustrated Textbook',
    format: 'PDF',
    url: '/assets/aistudio/TextBook_92a9e544.pdf',
    description:
      'Complete 26-page illustrated course textbook covering Modules 1–6, diagrams, self-check questions, and glossary.',
  },
  {
    id: 'reading-pack',
    title: 'Course Reading Pack & Rubrics',
    format: 'PDF',
    url: '/assets/aistudio/Reading_Material__edu_240._0936512f.pdf',
    description:
      'Readings 1–6 grounded in Police Order 2002, NIST OSAC standards, NRC (2014) eyewitness findings, Article 10A, and Case 001.',
  },
];

export const LEARNING_OBJECTIVES: string[] = [
  'Explain the basic stages and purpose of criminal investigation.',
  'Understand introductory forensic science, DNA analysis, and toxicology.',
  'Distinguish between different forms of evidence.',
  'Understand the role of forensic experts.',
  'Understand the importance of documenting evidence.',
  'Recognise how psychology and human behaviour can influence witness accounts.',
  'Explore basic legal principles.',
  'Analyse a fictional case study and present a logical, evidence-based conclusion.',
];

export const WEEKLY_PROGRESSION = [
  {
    week: 'Week 1',
    title: 'Introduction and Forensic Science',
    modules: 'Modules 1 & 2',
    resources: 'Animated teaching video, digital forensic diagrams, crossword, and terminology activities.',
    assessment: 'Forensic vocabulary challenge & collaborative tasks.',
  },
  {
    week: 'Week 2',
    title: 'Evidence and Psychology',
    modules: 'Modules 3 & 4',
    resources: 'Fictional evidence inventories, witness statements, interactive audio reader, and activities.',
    assessment: 'Witness statement analysis.',
  },
  {
    week: 'Week 3',
    title: 'Law and Justice',
    modules: 'Module 5',
    resources: 'Digital readings, courtroom scenarios, constitutional due process excerpts, and quizzes.',
    assessment: 'Mock courtroom discussion.',
  },
  {
    week: 'Week 4',
    title: 'Final Investigation',
    modules: 'Module 6 Capstone',
    resources: 'Case 001 fictional dossier ("The Missing Research File") and evidence synthesis matrix.',
    assessment: 'Final case analysis report and group presentation.',
  },
];

export const COURSE_MODULES: ModuleInfo[] = [
  {
    id: 'module-1',
    number: '01',
    title: 'Introduction to Criminal Investigation',
    headerTag: 'Investigative Logic & Statutory Oversight',
    weekLabel: 'Week 1',
    disciplines: ['Social Studies', 'Investigative Methodology'],
    image: COURSE_IMAGES.evidenceArchive,
    imageAlt:
      'University archival workbench displaying clean specimen trays, a calibrated scale ruler, and archival folders.',
    briefSummary:
      'Introduces criminal investigation as a lawful, evidence-driven discipline focused on establishing facts rather than confirming early assumptions, structured around the 5-stage inquiry pathway and Police Order 2002 oversight.',
    keyHighlights: [
      'Five sequential stages from scene preservation and documentation to hypothesis testing and final reporting.',
      'Guarding against premature cognitive closure through four core inquiry questions.',
      'Statutory separation of Investigation Wings and independent accountability under the Police Order 2002.',
    ],
    topicKeywords: ['module 1', 'introduction to criminal investigation', 'criminal investigation', 'week 1'],
    resources: [
      {
        id: 'm1-crossword',
        title: 'Forensic Module 1 Crossword Puzzle',
        format: 'PDF',
        url: '/assets/aistudio/Word_Game__dc692dd4.pdf',
        description: 'Printable terminology puzzle reinforcing core Module 1 concepts.',
      },
      {
        id: 'm1-crossword-key',
        title: 'Crossword Answer Key',
        format: 'PDF',
        url: '/assets/aistudio/Word_Game_-_Answer_Key_acd964da.pdf',
        description: 'Instructor and self-check solution grid for the Module 1 word game.',
      },
      {
        id: 'm1-social-media',
        title: 'Social Media Collaborative Task: "Detectives Online"',
        format: 'PDF',
        url: '/assets/aistudio/Social_Media_3c5dd9c3.pdf',
        description: '7-day structured collaborative activity (4 tasks, 40 marks total).',
      },
    ],
  },
  {
    id: 'module-2',
    number: '02',
    title: 'Introduction to Forensic Science',
    headerTag: 'Scientific Disciplines & NIST OSAC Standards',
    weekLabel: 'Week 1',
    disciplines: ['Forensic Science', 'Laboratory Standards'],
    image: COURSE_IMAGES.fingerprintAnalysis,
    imageAlt:
      'Macro photograph of a latent fingerprint ridge pattern illuminated on a clean glass laboratory slide.',
    briefSummary:
      'Surveys the major branches of modern forensic science—including DNA profiling, toxicology, trace evidence, friction ridge examination, and digital forensics—within NIST OSAC quality assurance standards.',
    keyHighlights: [
      'Peer-reviewed scientific validation, standardized reporting vocabulary, and QA/QC calibration.',
      'STR DNA analysis limits including secondary touch transfer, temporal uncertainty, and ANSI/ASB 136-26 contamination controls.',
      'Forensic toxicology thresholds and hardware write-blocked digital preservation.',
    ],
    topicKeywords: ['module 2', 'forensic science', 'dna', 'nist', 'osac'],
    resources: [
      {
        id: 'm2-reading',
        title: 'Reading 2 in Course Reading Pack (pp. 5–6)',
        format: 'PDF',
        url: '/assets/aistudio/Reading_Material__edu_240._0936512f.pdf',
        description: 'Forensic disciplines, NIST OSAC registry, STR DNA controls, and toxicology.',
      },
      {
        id: 'm2-textbook',
        title: 'Illustrated Textbook — Module 2',
        format: 'PDF',
        url: '/assets/aistudio/TextBook_92a9e544.pdf',
        description: 'Visual diagrams and introductory forensic science explanations.',
      },
    ],
  },
  {
    id: 'module-3',
    number: '03',
    title: 'Understanding and Evaluating Evidence',
    headerTag: 'Evidence Typology & Custody Integrity',
    weekLabel: 'Week 2',
    disciplines: ['Forensic Science', 'Critical Analysis'],
    image: COURSE_IMAGES.heroLab,
    imageAlt:
      'University researchers examining glass microscope slides at a clean laboratory workstation.',
    briefSummary:
      'Examines the six primary categories of forensic evidence, strict boundaries between direct observation, logical inference, and expert opinion, and chronological chain of custody documentation rules.',
    keyHighlights: [
      'Classification and handling of Physical, Biological, Digital, Documentary, Testimonial, and Expert evidence.',
      'Systematic 5-step evaluation: authenticity, relevance, reliability, probative weight, and corroboration.',
      'Chain of custody tamper-evident sealing and audit trails under UNODC ST/NAR/39 and NIST OSAC.',
    ],
    topicKeywords: ['module 3', 'evaluating evidence', 'evidence', 'chain of custody'],
    resources: [
      {
        id: 'm3-reading',
        title: 'Reading 3 in Course Reading Pack (pp. 7–8)',
        format: 'PDF',
        url: '/assets/aistudio/Reading_Material__edu_240._0936512f.pdf',
        description: 'Six evidence categories, observation vs. inference, and custody protocols.',
      },
      {
        id: 'm3-textbook',
        title: 'Illustrated Textbook — Module 3',
        format: 'PDF',
        url: '/assets/aistudio/TextBook_92a9e544.pdf',
        description: 'Evidence taxonomy charts and structured evaluation worksheets.',
      },
    ],
  },
  {
    id: 'module-4',
    number: '04',
    title: 'Psychology of Crime and Witness Memory',
    headerTag: 'Witness Memory & NRC (2014) Reforms',
    weekLabel: 'Week 2',
    disciplines: ['Psychology', 'Cognitive Science'],
    image: COURSE_IMAGES.psychologyStudy,
    imageAlt:
      'Researcher listening to audio recordings with studio headphones while taking notes in a quiet university observation room.',
    briefSummary:
      'Explores human memory as a dynamic, reconstructive process across encoding, storage, and retrieval, applying National Research Council (2014) findings on estimator and system variables in eyewitness accounts.',
    keyHighlights: [
      'Why human memory differs from a video recording and remains vulnerable to post-event influence.',
      'Estimator variables (lighting, distance, exposure duration, stress, weapon focus, cross-race bias).',
      'System variable safeguards: double-blind lineups, standardized instructions, description-matched fillers, and immediate confidence statements.',
    ],
    topicKeywords: ['module 4', 'psychology', 'witness memory', 'eyewitness', 'memory'],
    resources: [
      {
        id: 'm4-audio-reader',
        title: 'Module 4 Interactive One-Page Audio Reader',
        format: 'Interactive HTML',
        url: '/assets/aistudio/One_Page_Audio_Reader_-_Module_4_492d5e15.html',
        description:
          'Accessible read-aloud page with synchronized sentence highlighting, speed control, and voice playback.',
      },
      {
        id: 'm4-reading',
        title: 'Reading 4 in Course Reading Pack (pp. 9–10)',
        format: 'PDF',
        url: '/assets/aistudio/Reading_Material__edu_240._0936512f.pdf',
        description: 'Memory mechanics and National Research Council (2014) lineup standards.',
      },
    ],
  },
  {
    id: 'module-5',
    number: '05',
    title: 'Criminal Law, Justice and Ethics',
    headerTag: 'Constitutional Due Process & Evidentiary Rules',
    weekLabel: 'Week 3',
    disciplines: ['Law', 'Ethics', 'Social Studies'],
    image: COURSE_IMAGES.lawJustice,
    imageAlt:
      'University student reading bound legal texts beneath a warm brass lamp in a law seminar library.',
    briefSummary:
      'Covers the constitutional right to a fair trial and due process (Article 10A), statutory evidence admissibility under the Qanun-e-Shahadat Order 1984, and ethical duties including exculpatory disclosure.',
    keyHighlights: [
      'Article 10A protections against unlawful search, forced self-incrimination, and denial of counsel.',
      'Direct oral evidence rules (Articles 70–71) and qualified expert testimony standards (Article 59).',
      'Professional ethics: objectivity, impartiality, privacy, accountability, and mandatory exculpatory disclosure.',
    ],
    topicKeywords: ['module 5', 'criminal law', 'law', 'justice', 'ethics', 'due process'],
    resources: [
      {
        id: 'm5-reading',
        title: 'Reading 5 in Course Reading Pack (p. 11)',
        format: 'PDF',
        url: '/assets/aistudio/Reading_Material__edu_240._0936512f.pdf',
        description: 'Article 10A due process guarantees, Qanun-e-Shahadat rules, and disclosure ethics.',
      },
      {
        id: 'm5-textbook',
        title: 'Illustrated Textbook — Module 5',
        format: 'PDF',
        url: '/assets/aistudio/TextBook_92a9e544.pdf',
        description: 'Legal frameworks, courtroom principles, and ethical standards.',
      },
    ],
  },
  {
    id: 'module-6',
    number: '06',
    title: 'Case 001 — The Missing Research File',
    headerTag: 'Applied Interdisciplinary Capstone Investigation',
    weekLabel: 'Week 4 Capstone',
    disciplines: ['Interdisciplinary Synthesis', 'Applied Inquiry'],
    image: COURSE_IMAGES.caseResearchFile,
    imageAlt:
      'Overhead view of an academic investigation dossier, index cards, calibrated scale ruler, and blank chain-of-custody sheet.',
    briefSummary:
      'Applies all five prior modules to a fictional, non-graphic university scenario in which a restricted file ("Project Alpha") disappears between Monday afternoon and Tuesday morning, requiring evidence synthesis and balanced reporting.',
    keyHighlights: [
      'Cross-referencing six evidence items across digital server logs, friction ridge prints, witness statements, and gate logs.',
      'Separating directly observed facts from competing hypotheses and identifying exculpatory contradictions.',
      'Drafting a formal 6-part balanced case report grounded in statutory, scientific, and psychological standards.',
    ],
    topicKeywords: ['module 6', 'case 001', 'missing research file', 'capstone', 'final investigation'],
    resources: [
      {
        id: 'm6-reading',
        title: 'Case 001 Scenario & Activity Rubrics (pp. 12–18)',
        format: 'PDF',
        url: '/assets/aistudio/Reading_Material__edu_240._0936512f.pdf',
        description: 'Full Case 001 evidence inventory, competing hypotheses, and four practical rubrics.',
      },
      {
        id: 'm6-textbook',
        title: 'Illustrated Textbook — Case 001 Dossier',
        format: 'PDF',
        url: '/assets/aistudio/TextBook_92a9e544.pdf',
        description: 'Guided capstone walkthrough, reflection prompts, and course glossary.',
      },
    ],
  },
];
