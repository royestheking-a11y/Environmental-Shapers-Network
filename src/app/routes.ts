import { createBrowserRouter, redirect } from "react-router";
import { lazyWithRetry as lazy } from "../lib/lazyWithRetry";
import { Root } from "./Root";
import { RootErrorBoundary } from "./components/ui/RootErrorBoundary";
import Home from "./pages/Home";

const About = lazy(() => import("./pages/About"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const NewsArticle = lazy(() => import("./pages/NewsArticle"));
const Impact = lazy(() => import("./pages/Impact"));
const EventDetail = lazy(() => import("./pages/EventDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const Donate = lazy(() => import("./pages/Donate"));
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const ThematicAreaPage = lazy(() => import("./pages/ThematicAreaPage"));
const ProgramPage = lazy(() => import("./pages/ProgramPage"));
const OrganizationPage = lazy(() => import("./pages/OrganizationPage"));
const GetInvolvedPage = lazy(() => import("./pages/GetInvolvedPage"));
const AllPrograms = lazy(() => import("./pages/AllPrograms"));
const Methodology = lazy(() => import("./pages/Methodology"));
const Governance = lazy(() => import("./pages/Governance"));
const FAQPage = lazy(() => import("./pages/FAQPage"));
const Campaigns = lazy(() => import("./pages/Campaigns"));
const KnowledgeHub = lazy(() => import("./pages/KnowledgeHub"));
const MediaCenter = lazy(() => import("./pages/MediaCenter"));
const LegalPage = lazy(() => import("./pages/LegalPage"));
const ResearchAreaPage = lazy(() => import("./pages/ResearchAreaPage"));
const YouthEngagement = lazy(() => import("./pages/YouthEngagement"));
const ResearchPolicy = lazy(() => import("./pages/ResearchPolicy"));
const SeedDatabase = lazy(() => import("./pages/SeedDatabase"));

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    ErrorBoundary: RootErrorBoundary,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "about/methodology", Component: Methodology },
      { path: "about/governance", Component: Governance },
      { path: "about/:section", Component: About },
      { path: "projects", Component: Projects },
      { path: "projects/:id", Component: ProjectDetail },
      { path: "impact", Component: Impact },
      { path: "contact", Component: Contact },
      { path: "donate", Component: Donate },
      // Thematic Areas Directory & Detail Pages
      { path: "thematic-areas", Component: ThematicAreaPage },
      { path: "thematic-areas/:area", Component: ThematicAreaPage },
      { path: "what-we-do", loader: () => redirect("/about/methodology") },
      // Programs
      { path: "programs", Component: AllPrograms },
      { path: "programs/youth", Component: YouthEngagement },
      { path: "programs/methodology", loader: () => redirect("/about/methodology") },
      { path: "programs/:program", Component: ProgramPage },
      { path: "insights", Component: ProgramPage },
      { path: "events", Component: ProgramPage },
      { path: "events/:id", Component: EventDetail },
      // Campaigns (public)
      { path: "campaigns", Component: Campaigns },
      // Organization
      { path: "our-team", Component: OrganizationPage },
      { path: "board", Component: OrganizationPage },
      { path: "reports", Component: OrganizationPage },
      { path: "awards", Component: OrganizationPage },
      { path: "organization/our-team", Component: OrganizationPage },
      { path: "organization/board", Component: OrganizationPage },
      { path: "organization/reports", Component: OrganizationPage },
      { path: "organization/awards", Component: OrganizationPage },
      // Get Involved
      { path: "volunteer", Component: GetInvolvedPage },
      { path: "global-representatives", Component: GetInvolvedPage },
      { path: "representatives", Component: GetInvolvedPage },
      { path: "membership", Component: GetInvolvedPage },
      { path: "campus-chapters", Component: GetInvolvedPage },
      { path: "partner", Component: GetInvolvedPage },
      { path: "careers", Component: GetInvolvedPage },
      // Resources
      { path: "faq", Component: FAQPage },
      { path: "knowledge-hub", Component: KnowledgeHub },
      { path: "media-center", Component: MediaCenter },
      { path: "research", Component: ResearchPolicy },
      { path: "research/:area", Component: ResearchAreaPage },
      // News articles
      { path: "news/:id", Component: NewsArticle },
      // Legal
      { path: "privacy", Component: LegalPage },
      { path: "terms", Component: LegalPage },
      { path: "cookie-policy", Component: LegalPage },
      { path: "accessibility", Component: LegalPage },
      // Admin
      { path: "admin", Component: AdminLogin },
      { path: "admin/dashboard", Component: AdminDashboard },
      { path: "admin/dashboard/:section", Component: AdminDashboard },
      { path: "admin/:section", Component: AdminDashboard },
      // Database Seeder
      { path: "seed-database", Component: SeedDatabase },
      { path: "admin/seed-database", Component: SeedDatabase },
      // Catch-all
      { path: "*", Component: Home },
    ],
  },
]);
