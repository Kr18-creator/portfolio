'use client';

import { PortfolioProvider, usePortfolio } from '@/context/PortfolioContext';
import ReferenceShell from '@/components/ReferenceShell';
import { HomePage, AboutPage, ExperiencePage, ProjectsPage, EducationPage, SkillsPage, RecognitionPage, ReviewsPage, PostsPage, ContactPage } from '@/components/ReferencePages';

const PAGE_MAP = {
  home: HomePage,
  about: AboutPage,
  experience: ExperiencePage,
  projects: ProjectsPage,
  education: EducationPage,
  skills: SkillsPage,
  recognition: RecognitionPage,
  reviews: ReviewsPage,
  posts: PostsPage,
  contact: ContactPage,
};

function AppContent() {
  const { activePage, isTransitioning } = usePortfolio();
  const ActivePage = PAGE_MAP[activePage] || HomePage;

  return <ReferenceShell page={<div className={`page-shell ${isTransitioning ? 'transitioning' : 'visible'}`}><ActivePage /></div>} />;
}

export default function Home() {
  return <PortfolioProvider><AppContent /></PortfolioProvider>;
}
