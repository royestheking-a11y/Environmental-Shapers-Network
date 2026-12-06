import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Edit3, Trash2, AlertCircle, Save, LayoutTemplate, Users, History, AlignLeft, Image as ImageIcon, Target, Globe2, BarChart3, Award, TreePine, Calendar, ExternalLink, Link2, Sparkles } from "lucide-react";
import { useFirestoreData, saveFirestoreData } from "../../../../lib/useFirestore";
import { logAdminActivity } from "../../../../lib/activityLogger";
import { resolveIcon } from "./ProgramsView";
import { ImageUploadField } from "../../../components/ui/ImageUploadField";
import { getInitialStats } from "./StatsAdminView";

// Types
export interface AboutHeroData {
  title1: string;
  title2: string;
  description: string;
  foundedText: string;
}

export interface AboutStoryData {
  headline1: string;
  headline2: string;
  quoteText: string;
  quoteAuthor: string;
  paragraph1: string;
  paragraph2: string;
  paragraph3: string;
}

export interface AboutMilestone {
  id: number;
  year: string;
  title: string;
  desc: string;
  iconName: string;
  color: string;
}

export interface AboutTeamMember {
  id: number;
  name: string;
  role: string;
  country: string;
  bio: string;
  img: string;
  tags: string[];
  category: "Advisor" | "BD" | "USA" | "Global" | "Founder" | "Board";
  imagePosition?: "top" | "center" | "bottom";
  linkedin?: string;
  email?: string;
}

export interface AwardItem {
  id: number;
  year: string;
  title: string;
  org: string;
  category: string;
  img: string;
}

export const initialAwards: AwardItem[] = [
  { id: 1, year: "2026", title: "UNEP Champions of the Earth", org: "United Nations Environment Programme", category: "Science & Innovation", img: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=600" },
  { id: 2, year: "2025", title: "Global Green Award", org: "International Union for Conservation of Nature", category: "Best Environmental NGO", img: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=600" },
  { id: 3, year: "2025", title: "Earth Defenders Prize", org: "Goldman Environmental Prize", category: "Environmental Defense", img: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600" },
  { id: 4, year: "2024", title: "Climate Action Leadership Award", org: "World Resources Institute", category: "Policy & Leadership", img: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&q=80&w=600" },
  { id: 5, year: "2024", title: "Innovation for the Planet", org: "World Economic Forum", category: "Technology & Innovation", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600" },
  { id: 6, year: "2023", title: "Ocean Guardian Award", org: "Ocean Conservancy", category: "Marine Conservation", img: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&q=80&w=600" },
];

export interface VisionMissionItem {
  id: number;
  title: string;
  description: string;
}

export interface AboutVisionMissionData {
  missionItems: VisionMissionItem[];
  visionItems: VisionMissionItem[];
  megaVisionTitle: string;
  megaVisionDescription: string;
}

export interface GlobalPresenceRegion {
  id: number;
  region: string;
  countries: string;
  iconName: string;
  color: string;
}

export interface AboutGlobalPresenceData {
  description: string;
  regions: GlobalPresenceRegion[];
  milestoneTitle: string;
  milestoneLocationDate: string;
  milestoneProgress: number;
  milestoneGoal: string;
  image?: string;
}

// Initial Data
export const initialHeroData: AboutHeroData = {
  title1: "Shaping the World's",
  title2: "Environmental Future",
  description: "We are a global movement of scientists, advocates, and community leaders united by one conviction: a healthy planet is not a privilege — it is the foundation of human dignity.",
  foundedText: "Founded 2019 · Dhaka, Bangladesh"
};

export const initialStoryData: AboutStoryData = {
  headline1: "Born from Urgency,",
  headline2: "Sustained by Purpose",
  quoteText: "\"When the floods came and scientists confirmed climate change as the cause, we realized that hope without action was just a comfortable lie. We had to build something real.\"",
  quoteAuthor: "Imran Hossain & Abu Hanif · Co-Founders",
  paragraph1: "ESN was born in the summer of 2019, weeks after Bangladesh recorded its worst monsoon flooding in a generation. Scientists from MIT and IPCC confirmed what local communities already feared — climate change was amplifying these disasters. A group of young people, led by Imran Hossain and Abu Hanif, responded not with despair but with a plan.",
  paragraph2: "They planted 1,000 mangrove seedlings in the Sundarbans that first weekend. Within six months, 400 volunteers had joined. Within a year, they had their first international chapter in Kolkata. What followed was not a slow institutional climb but an organic explosion of communities joining a movement they felt was genuinely theirs.",
  paragraph3: "Today ESN operates in 80+ countries — but the ethos remains unchanged: local ownership, global solidarity, science-driven humility, and a refusal to accept that the world's poorest communities should bear the heaviest burden of a crisis they did least to create."
};

export const initialMilestones: AboutMilestone[] = [
  { id: 1, year: "2019", title: "A Movement is Born", iconName: "Sprout", color: "#4CAF50", desc: "ESN was founded in Dhaka after catastrophic monsoon floods were linked directly to climate change. Imran Hossain, Abu Hanif and fellow students pledged to turn grief into action — planting 1,000 mangrove saplings in their first weekend." },
  { id: 2, year: "2021", title: "Crossing Borders", iconName: "Globe2", color: "#0B5D3F", desc: "Expanded to India and Nepal with our first cross-border reforestation program. The 'Green Corridor' project connected degraded forest patches across three nations, covering over 8,000 hectares." },
  { id: 3, year: "2022", title: "UN Recognition", iconName: "Award", color: "#D6A95A", desc: "Received ECOSOC Special Consultative Status — one of the youngest NGOs in history to achieve this recognition. We presented at the UNFCCC COP25 in Madrid, representing 34 countries." },
  { id: 4, year: "2023", title: "50 Countries Reached", iconName: "MapPin", color: "#173B63", desc: "Active projects and campus chapters now span 50 countries across 5 continents. Launched our flagship Youth Climate Leadership program, training 4,000+ youth advocates in their first cohort." },
  { id: 5, year: "2024", title: "One Million Trees", iconName: "TreePine", color: "#4CAF50", desc: "Celebrated the planting of our 1 millionth tree — a mangrove seedling in the Sundarbans, Bangladesh. The landmark was witnessed by community leaders, diplomats, and 300 volunteers from 40 countries." },
  { id: 6, year: "2025", title: "Climate Finance Hub", iconName: "Zap", color: "#0B5D3F", desc: "Launched the ESN Climate Finance Accelerator, channeling $12M to 180 grassroots environmental projects in the Global South. Opened regional headquarters in Nairobi, Bogotá, and Jakarta." },
  { id: 7, year: "2026", title: "The Global Platform", iconName: "BookOpen", color: "#D6A95A", desc: "Launched this integrated digital platform connecting 12,000+ communities across 80+ countries. Now the largest open-source environmental data network in Asia and Africa, powering science-based action." },
];

export const initialTeamMembers: AboutTeamMember[] = [
  { id: 1, name: "Imran Hossain", role: "Co-Founder", country: "Dhaka, Bangladesh", bio: "Former flood-disaster volunteer turned global climate advocate. Imran has spoken at UN Climate COPs.", img: "", tags: ["Climate Policy", "Leadership"], category: "Founder" },
  { id: 2, name: "Abu Hanif", role: "Co-Founder", country: "Dhaka, Bangladesh", bio: "Passionate environmentalist and community leader. Abu Hanif has been instrumental in scaling our grassroots chapters globally.", img: "", tags: ["Community", "Strategy"], category: "Founder" },
  { id: 3, name: "Rahim Uddin", role: "Country Director, BD", country: "Dhaka, Bangladesh", bio: "Oversees all operational initiatives and local community engagement across Bangladesh.", img: "", tags: ["Operations", "Local Outreach"], category: "BD" },
  { id: 4, name: "Sumaiya Binte", role: "Head of Campaigns, BD", country: "Chittagong, Bangladesh", bio: "Leads national campaigns focusing on youth involvement and coastal resilience.", img: "", tags: ["Campaigns", "Youth"], category: "BD" },
  { id: 5, name: "Carlos Rodriguez", role: "Regional Director, Americas", country: "Bogotá, Colombia", bio: "Conservation biologist with 12 years in Amazonian field research. Carlos built ESN's Latin American network from 3 to 28 active countries in just four years.", img: "", tags: ["Conservation", "Biodiversity"], category: "Global" },
  { id: 6, name: "Amara Osei", role: "Director of Community Programs", country: "Accra, Ghana", bio: "Community organizer and former UN Environment Programme fellow. Amara designed ESN's grassroots engagement model now used by 6,000+ local chapters worldwide.", img: "", tags: ["Community", "Inclusion"], category: "Global" },
  { id: 7, name: "Dr. Saleemul Huq (Late)", role: "Chief Scientific Advisor", country: "Bangladesh", bio: "Pioneering climate scientist and leading authority on climate change adaptation in developing countries.", img: "", tags: ["Climate Science", "Adaptation"], category: "Advisor" },
  { id: 8, name: "Prof. Johan Rockström", role: "Global Strategy Advisor", country: "Sweden", bio: "Internationally recognized scientist on global sustainability issues, known for the Planetary Boundaries framework.", img: "", tags: ["Sustainability", "Earth Systems"], category: "Advisor" },
  { id: 9, name: "Sarah Jenkins", role: "Country Director, USA", country: "Washington D.C., USA", bio: "Environmental policy strategist spearheading North American climate coalitions, youth advocacy, and renewable energy partnerships.", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600", tags: ["Policy", "North America", "Clean Energy"], category: "USA" },
  { id: 10, name: "Marcus Hayes", role: "Head of Partnerships, USA", country: "San Francisco, USA", bio: "Connecting grassroots climate innovations with sustainability leaders and tech coalitions across the US.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600", tags: ["Partnerships", "Innovation"], category: "USA" }
];


export const initialVisionMissionData: AboutVisionMissionData = {
  missionItems: [
    { id: 1, title: "Science-Backed Action", description: "Equipping communities with localized climate data to implement effective, long-term environmental conservation." },
    { id: 2, title: "Youth Leadership", description: "Training the next generation of climate advocates to take policy-level action and grassroots leadership in vulnerable areas." },
    { id: 3, title: "Policy Advocacy", description: "Working hand-in-hand with governments to ensure marginalized voices directly shape national environmental policies." }
  ],
  visionItems: [
    { id: 1, title: "Net-Zero Communities", description: "By 2050, we envision 5,000+ localized chapters successfully transitioning their economies to sustainable, zero-waste models." },
    { id: 2, title: "Climate Justice Achieved", description: "A world where the most vulnerable populations are fully protected and independently equipped to adapt to extreme weather." }
  ],
  megaVisionTitle: "A Restored Planet",
  megaVisionDescription: "Our ultimate metric for success: thriving, interconnected ecosystems where humanity operates entirely within the Earth's natural boundaries."
};

export const initialGlobalPresenceData: AboutGlobalPresenceData = {
  description: "Our model rejects the traditional \"headquarters knows best\" approach. Every region has full autonomy over program design, funding allocation, and community partnerships — supported by a shared platform, shared data, and shared values.",
  regions: [
    { id: 1, region: "South Asia", countries: "12 countries", iconName: "MapPin", color: "#0B5D3F" },
    { id: 2, region: "Sub-Saharan Africa", countries: "22 countries", iconName: "Globe2", color: "#173B63" },
    { id: 3, region: "Latin America", countries: "18 countries", iconName: "Leaf", color: "#4CAF50" },
    { id: 4, region: "Southeast Asia", countries: "10 countries", iconName: "Sprout", color: "#0B5D3F" },
    { id: 5, region: "MENA", countries: "8 countries", iconName: "Sun", color: "#D6A95A" },
    { id: 6, region: "Europe & NA", countries: "10 countries", iconName: "TreePine", color: "#173B63" }
  ],
  milestoneTitle: "40,000+ Trees Planted",
  milestoneLocationDate: "Sundarbans & coastal Bangladesh · Since 2019",
  milestoneProgress: 80,
  milestoneGoal: "Next goal: 50,000 trees"
};


export default function AboutPageAdminView() {
  const [activeTab, setActiveTab] = useState<"hero" | "story" | "milestones" | "team" | "vision" | "presence" | "awards">("hero");

  const [heroData, setHeroData] = useFirestoreData<AboutHeroData>("esn_about_hero", initialHeroData);
  const [storyData, setStoryData] = useFirestoreData<AboutStoryData>("esn_about_story", initialStoryData);
  const [milestones, setMilestones] = useFirestoreData<AboutMilestone[]>("esn_about_milestones", initialMilestones);
  const [teamMembers, setTeamMembers] = useFirestoreData<AboutTeamMember[]>("esn_about_team", initialTeamMembers);
  const [visionData, setVisionData] = useFirestoreData<AboutVisionMissionData>("esn_about_vision_mission", initialVisionMissionData);
  const [presenceData, setPresenceData] = useFirestoreData<AboutGlobalPresenceData>("esn_about_global_presence", initialGlobalPresenceData);
  const [awards, setAwards] = useFirestoreData<AwardItem[]>("esn_awards_admin", initialAwards);
  const [statsData, setStatsData] = useFirestoreData<any[]>("esn_stats_admin", []);

  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);

  const notifySave = (msg: string) => {
    setSaveSuccess(msg);
    setTimeout(() => setSaveSuccess(null), 3000);
  };

  // Milestone editing state
  const [showAddMilestone, setShowAddMilestone] = useState(false);
  const [editingMilestoneId, setEditingMilestoneId] = useState<number | null>(null);
  const [milestoneFormData, setMilestoneFormData] = useState<Partial<AboutMilestone>>({});

  // Team editing state
  const [showAddTeam, setShowAddTeam] = useState(false);
  const [editingTeamId, setEditingTeamId] = useState<number | null>(null);
  const [teamFormData, setTeamFormData] = useState<Partial<AboutTeamMember>>({ tags: [] });
  const [teamCategoryFilter, setTeamCategoryFilter] = useState<string>("All");

  // Awards editing state
  const [showAddAward, setShowAddAward] = useState(false);
  const [editingAwardId, setEditingAwardId] = useState<number | null>(null);
  const [awardFormData, setAwardFormData] = useState<Partial<AwardItem>>({
    year: new Date().getFullYear().toString(),
    category: "Science & Innovation",
    img: ""
  });

  const handleSaveAward = async () => {
    if (!awardFormData.title || !awardFormData.org) {
      alert("Please enter both the Award Title and Issuing Organization.");
      return;
    }
    let newAwards: AwardItem[];
    if (editingAwardId !== null) {
      newAwards = awards.map(a => a.id === editingAwardId ? { ...a, ...awardFormData } as AwardItem : a);
    } else {
      const newId = awards.length > 0 ? Math.max(...awards.map(a => a.id)) + 1 : 1;
      const newAward: AwardItem = {
        id: newId,
        year: awardFormData.year || new Date().getFullYear().toString(),
        title: awardFormData.title || "",
        org: awardFormData.org || "",
        category: awardFormData.category || "Environmental Defense",
        img: awardFormData.img || "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600"
      };
      newAwards = [newAward, ...awards];
    }
    setAwards(newAwards);
    await saveFirestoreData("esn_awards_admin", newAwards);

    await logAdminActivity("Updated Awards", "CMS", `Saved award recognition: ${awardFormData.title}`, "info");
    setShowAddAward(false);
    setEditingAwardId(null);
    setAwardFormData({ year: new Date().getFullYear().toString(), category: "Science & Innovation", img: "" });
    notifySave("International Award saved and published live!");
  };

  const handleDeleteAward = async (id: number) => {
    const newAwards = awards.filter(a => a.id !== id);
    setAwards(newAwards);
    await saveFirestoreData("esn_awards_admin", newAwards);

    await logAdminActivity("Removed Award", "CMS", "Removed an award recognition entry.", "warning");
    notifySave("Award entry removed.");
  };

  const handleSaveHero = async () => {
    setIsSaving(true);
    await saveFirestoreData("esn_about_hero", heroData);
    await logAdminActivity("Updated About Page", "CMS", "Saved updates to About page Hero section.", "info");
    setIsSaving(false);
    notifySave("Hero section updated and published live!");
  };

  const handleSaveStory = async () => {
    setIsSaving(true);
    await saveFirestoreData("esn_about_story", storyData);
    await logAdminActivity("Updated About Page", "CMS", "Saved updates to Story & Quote.", "info");
    setIsSaving(false);
    notifySave("Story & Quote updated and published live!");
  };

  const handleSaveVision = async () => {
    setIsSaving(true);
    await saveFirestoreData("esn_about_vision_mission", visionData);
    await logAdminActivity("Updated About Page", "CMS", "Saved updates to Vision & Mission.", "info");
    setIsSaving(false);
    notifySave("Vision & Mission updated and published live!");
  };

  const handleSavePresence = async () => {
    setIsSaving(true);
    await saveFirestoreData("esn_about_global_presence", presenceData);
    await logAdminActivity("Updated About Page", "CMS", "Saved updates to Global Presence.", "info");
    setIsSaving(false);
    notifySave("Global Presence updated and published live!");
  };

  const handleSaveMilestone = async () => {
    if (!milestoneFormData.title || !milestoneFormData.year) return;
    let newMilestones: AboutMilestone[];
    if (editingMilestoneId !== null) {
      newMilestones = milestones.map(m => m.id === editingMilestoneId ? { ...m, ...milestoneFormData } as AboutMilestone : m);
    } else {
      const newId = milestones.length > 0 ? Math.max(...milestones.map(m => m.id)) + 1 : 1;
      newMilestones = [...milestones, { ...milestoneFormData, id: newId } as AboutMilestone];
    }
    setMilestones(newMilestones);
    await saveFirestoreData("esn_about_milestones", newMilestones);
    await logAdminActivity("Updated Milestone", "CMS", `Saved milestone "${milestoneFormData.title}" (${milestoneFormData.year}).`, "info");
    setShowAddMilestone(false);
    notifySave("Milestone saved and published live!");
  };

  const handleDeleteMilestone = async (id: number) => {
    const newMilestones = milestones.filter(m => m.id !== id);
    setMilestones(newMilestones);
    await saveFirestoreData("esn_about_milestones", newMilestones);
    await logAdminActivity("Deleted Milestone", "CMS", "Deleted a milestone from the About page timeline.", "warning");
    notifySave("Milestone deleted and updated live!");
  };

  const handleSaveTeam = async () => {
    if (!teamFormData.name || !teamFormData.role) return;
    let newTeam: AboutTeamMember[];
    if (editingTeamId !== null) {
      newTeam = teamMembers.map(t => t.id === editingTeamId ? { ...t, ...teamFormData } as AboutTeamMember : t);
    } else {
      const newId = teamMembers.length > 0 ? Math.max(...teamMembers.map(t => t.id)) + 1 : 1;
      newTeam = [...teamMembers, { ...teamFormData, id: newId } as AboutTeamMember];
    }
    setTeamMembers(newTeam);
    await saveFirestoreData("esn_about_team", newTeam);
    await logAdminActivity("Updated Team Member", "CMS", `Saved profile for ${teamFormData.name} (${teamFormData.role}).`, "info");
    setShowAddTeam(false);
    setTeamFormData({ category: "Global", tags: [], img: "" });
  };

  const handleDeleteTeam = async (id: number) => {
    const newTeam = teamMembers.filter(t => t.id !== id);
    setTeamMembers(newTeam);
    await saveFirestoreData("esn_about_team", newTeam);
    await logAdminActivity("Removed Team Member", "CMS", "Removed a team member profile from the About page.", "warning");
  };

  const tabs = [
    { id: "hero", label: "Hero Section", icon: LayoutTemplate },
    { id: "story", label: "Story & Quote", icon: AlignLeft },
    { id: "milestones", label: "Milestones", icon: History },
    { id: "team", label: "Team & Advisors", icon: Users },
    { id: "vision", label: "Vision & Mission", icon: Target },
    { id: "presence", label: "Global Presence", icon: Globe2 },
    { id: "awards", label: "Awards & Recognition", icon: Award },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="text-gray-900 font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>About Page CMS</h3>
        <p className="text-sm text-gray-400">Manage all content for the About Page</p>
      </div>

      {/* Interconnected Impact Notice */}
      <div className="bg-gradient-to-r from-[#0B5D3F]/10 via-[#173B63]/10 to-[#4CAF50]/10 border border-[#4CAF50]/30 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#0B5D3F] text-white flex items-center justify-center shrink-0 shadow-sm">
            <BarChart3 size={20} className="text-[#81C784]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#0B5D3F] uppercase tracking-wider">
                Interconnected Impact Metrics
              </span>
              <span className="bg-[#4CAF50] text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                Auto-Synced Live
              </span>
            </div>
            <p className="text-xs text-gray-600 mt-0.5">
              The 4 stat cards in About Hero (Countries, Trees, Communities, Years) and the full <strong>Impact at Scale</strong> section are automatically connected in real-time with the main Impact Stats.
            </p>
          </div>
        </div>
        <a
          href="/admin/stats"
          className="px-4 py-2 rounded-xl bg-white border border-[#4CAF50]/40 text-[#0B5D3F] text-xs font-bold hover:bg-[#0B5D3F] hover:text-white transition-all flex items-center gap-1.5 shrink-0"
        >
          Edit Impact Stats
        </a>
      </div>

      <AnimatePresence>
        {saveSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-sm font-semibold"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {saveSuccess}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-2">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                activeTab === tab.id ? "bg-[#0B5D3F] text-white" : "bg-white text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "hero" && (
        <div className="bg-white rounded-2xl p-6 border border-gray-100">

          {/* Live Impact Stats Preview — exactly what shows in the 4 hero stat cards */}
          {(() => {
            const liveStat = statsData && statsData.length > 0 ? statsData : getInitialStats();
            function fmt(n: number) {
              if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
              if (n >= 1000) return (n / 1000).toFixed(0) + "K";
              return n.toLocaleString();
            }
            const treeStat = liveStat.find((s: any) => s.label?.toLowerCase().includes("tree") || s.iconName === "TreePine");
            const countriesStat = liveStat.find((s: any) => s.label?.toLowerCase().includes("countr") || s.label?.toLowerCase().includes("nation") || s.iconName === "Globe2");
            const communitiesStat = liveStat.find((s: any) => s.label?.toLowerCase().includes("communit") || s.label?.toLowerCase().includes("chapter"));
            const currentYear = new Date().getFullYear();
            const yearsNum = Math.max(currentYear - 2019, 7);

            const cards = [
              {
                icon: Globe2,
                value: countriesStat ? `${fmt(countriesStat.value)}${countriesStat.suffix ?? "+"}` : "80+",
                label: countriesStat?.label || "Countries Active",
                color: "#0B5D3F",
                connected: !!countriesStat,
              },
              {
                icon: TreePine,
                value: treeStat ? `${fmt(treeStat.value)}${treeStat.suffix ?? "+"}` : "2.4M+",
                label: treeStat?.label || "Trees Planted",
                color: "#4CAF50",
                connected: !!treeStat,
              },
              {
                icon: Users,
                value: communitiesStat ? `${fmt(communitiesStat.value)}${communitiesStat.suffix ?? "+"}` : "12K+",
                label: communitiesStat?.label || "Communities Reached",
                color: "#173B63",
                connected: !!communitiesStat,
              },
              {
                icon: Calendar,
                value: `${yearsNum} Yrs`,
                label: "Of Impact",
                color: "#D6A95A",
                connected: true,
              },
            ];

            return (
              <div className="mb-6 bg-gradient-to-br from-[#F0FDF4] to-[#EFF6FF] border border-[#4CAF50]/25 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-[#0B5D3F] flex items-center justify-center">
                        <BarChart3 size={14} className="text-[#81C784]" />
                      </div>
                      <span className="text-sm font-bold text-[#0B5D3F]">About Hero — Live Stat Cards Preview</span>
                      <span className="text-[10px] font-bold text-white bg-[#4CAF50] px-2 py-0.5 rounded-full">Auto-Synced</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1 ml-9">These 4 cards on the public About page pull directly from <strong>Impact Stats</strong>. Change values there to update here.</p>
                  </div>
                  <a
                    href="/admin/stats"
                    className="flex items-center gap-1.5 text-xs font-bold text-[#0B5D3F] bg-white border border-[#4CAF50]/40 px-3 py-2 rounded-xl hover:bg-[#0B5D3F] hover:text-white transition-all shrink-0"
                  >
                    Edit Impact Stats <ExternalLink size={12} />
                  </a>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {cards.map((card, i) => {
                    const Icon = card.icon;
                    return (
                      <div key={i} className="bg-white rounded-xl p-4 border border-gray-100 text-center shadow-sm">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: card.color + "18" }}>
                          <Icon size={18} style={{ color: card.color }} />
                        </div>
                        <div className="text-xl font-black text-gray-900 mb-0.5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                          {card.value}
                        </div>
                        <div className="text-[11px] text-gray-500 font-medium">{card.label}</div>
                        <div className={`mt-1.5 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full inline-block ${
                          card.connected
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}>
                          {i === 3 ? "Auto-calculated" : card.connected ? "Connected" : "Using fallback"}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <p className="text-[11px] text-gray-400 mt-3 text-center flex items-center justify-center gap-1">
                  <Sparkles size={12} className="text-[#0B5D3F]" />
                  <span>To change these numbers, go to <a href="/admin/stats" className="text-[#0B5D3F] font-semibold underline">Admin → Impact Stats</a> and edit the values there.</span>
                </p>
              </div>
            );
          })()}

          <div className="grid gap-4 mb-6">
            <div>
              <label className="text-xs font-bold text-gray-600 mb-1.5 block">Title Part 1</label>
              <input type="text" value={heroData?.title1 || ""} onChange={e => setHeroData({ ...heroData, title1: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 mb-1.5 block">Title Part 2 (Green)</label>
              <input type="text" value={heroData?.title2 || ""} onChange={e => setHeroData({ ...heroData, title2: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 mb-1.5 block">Description</label>
              <textarea rows={3} value={heroData?.description || ""} onChange={e => setHeroData({ ...heroData, description: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 mb-1.5 block">Founded Badge Text</label>
              <input type="text" value={heroData?.foundedText || ""} onChange={e => setHeroData({ ...heroData, foundedText: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
            </div>
          </div>
          <button onClick={handleSaveHero} disabled={isSaving} className="flex items-center gap-2 bg-[#0B5D3F] text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-[#0a5237] transition-all">
            <Save size={16} /> {isSaving ? "Saving..." : "Save Hero"}
          </button>
        </div>
      )}

      {activeTab === "story" && (
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <div className="grid gap-4 mb-6">
            <div className="grid md:grid-cols-2 gap-4">
               <div>
                <label className="text-xs font-bold text-gray-600 mb-1.5 block">Headline Part 1</label>
                <input type="text" value={storyData?.headline1 || ""} onChange={e => setStoryData({ ...storyData, headline1: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 mb-1.5 block">Headline Part 2 (Green Gradient)</label>
                <input type="text" value={storyData?.headline2 || ""} onChange={e => setStoryData({ ...storyData, headline2: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 mb-1.5 block">Co-Founder Quote</label>
              <textarea rows={2} value={storyData?.quoteText || ""} onChange={e => setStoryData({ ...storyData, quoteText: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 mb-1.5 block">Quote Author</label>
              <input type="text" value={storyData?.quoteAuthor || ""} onChange={e => setStoryData({ ...storyData, quoteAuthor: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 mb-1.5 block">Story Paragraph 1</label>
              <textarea rows={3} value={storyData?.paragraph1 || ""} onChange={e => setStoryData({ ...storyData, paragraph1: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 mb-1.5 block">Story Paragraph 2</label>
              <textarea rows={3} value={storyData?.paragraph2 || ""} onChange={e => setStoryData({ ...storyData, paragraph2: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 mb-1.5 block">Story Paragraph 3</label>
              <textarea rows={3} value={storyData?.paragraph3 || ""} onChange={e => setStoryData({ ...storyData, paragraph3: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
            </div>
          </div>
          <button onClick={handleSaveStory} disabled={isSaving} className="flex items-center gap-2 bg-[#0B5D3F] text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-[#0a5237] transition-all">
            <Save size={16} /> {isSaving ? "Saving..." : "Save Story"}
          </button>
        </div>
      )}

      {activeTab === "milestones" && (
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
           <div className="flex justify-between items-center mb-6">
             <h4 className="font-bold text-gray-900">Journey Milestones</h4>
             <button onClick={() => { setEditingMilestoneId(null); setMilestoneFormData({ iconName: "Sprout", color: "#4CAF50" }); setShowAddMilestone(true); }} className="flex items-center gap-2 bg-[#0B5D3F] text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#0a5237]">
               <Plus size={16} /> Add Milestone
             </button>
           </div>
           
           <AnimatePresence>
             {showAddMilestone && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mb-6 bg-[#F6FBF8] p-5 rounded-xl border border-[#4CAF50]/30 overflow-hidden">
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="text-xs font-bold text-gray-600 mb-1.5 block">Year</label>
                      <input type="text" value={milestoneFormData.year || ""} onChange={e => setMilestoneFormData({ ...milestoneFormData, year: e.target.value })} className="w-full px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-600 mb-1.5 block">Title</label>
                      <input type="text" value={milestoneFormData.title || ""} onChange={e => setMilestoneFormData({ ...milestoneFormData, title: e.target.value })} className="w-full px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-xs font-bold text-gray-600 mb-1.5 block">Description</label>
                      <textarea rows={2} value={milestoneFormData.desc || ""} onChange={e => setMilestoneFormData({ ...milestoneFormData, desc: e.target.value })} className="w-full px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-600 mb-1.5 block">Lucide Icon Name</label>
                      <input type="text" value={milestoneFormData.iconName || ""} onChange={e => setMilestoneFormData({ ...milestoneFormData, iconName: e.target.value })} className="w-full px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-600 mb-1.5 block">Color</label>
                      <div className="flex gap-2">
                        <input type="color" value={milestoneFormData.color || "#4CAF50"} onChange={e => setMilestoneFormData({ ...milestoneFormData, color: e.target.value })} className="w-10 h-10 rounded cursor-pointer" />
                        <input type="text" value={milestoneFormData.color || ""} onChange={e => setMilestoneFormData({ ...milestoneFormData, color: e.target.value })} className="w-full px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={handleSaveMilestone} className="bg-[#0B5D3F] text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#0a5237]">Save Milestone</button>
                    <button onClick={() => setShowAddMilestone(false)} className="px-4 py-2 text-gray-500 font-semibold text-sm hover:bg-gray-100 rounded-xl">Cancel</button>
                  </div>
                </motion.div>
             )}
           </AnimatePresence>

           <div className="flex flex-col gap-3">
             {milestones.map(m => (
               <div key={m.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:border-[#4CAF50]/30 transition-all">
                 <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-white shadow-sm" style={{ backgroundColor: m.color }}>
                     {m.year}
                   </div>
                   <div>
                     <h5 className="font-bold text-gray-900">{m.title}</h5>
                     <p className="text-xs text-gray-500 line-clamp-1">{m.desc}</p>
                   </div>
                 </div>
                 <div className="flex gap-2">
                   <button onClick={() => { setEditingMilestoneId(m.id); setMilestoneFormData(m); setShowAddMilestone(true); }} className="p-2 text-gray-400 hover:text-[#0B5D3F] hover:bg-gray-50 rounded-lg"><Edit3 size={16} /></button>
                   <button onClick={() => handleDeleteMilestone(m.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={16} /></button>
                 </div>
               </div>
             ))}
           </div>
        </div>
      )}

      {activeTab === "team" && (
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
           <div className="flex justify-between items-center mb-6">
             <div>
               <h4 className="font-bold text-gray-900">Team & Advisors</h4>
               <p className="text-xs text-gray-400 mt-0.5">Manage leadership, Bangladesh team, USA team, and advisory board profiles</p>
             </div>
             <button
               onClick={() => {
                 setEditingTeamId(null);
                 setTeamFormData({
                   category: (teamCategoryFilter !== "All" && ["Founder", "Board", "BD", "USA", "Global", "Advisor"].includes(teamCategoryFilter))
                     ? (teamCategoryFilter as any)
                     : "USA",
                   tags: [],
                   img: "",
                   country: teamCategoryFilter === "USA" ? "United States" : teamCategoryFilter === "BD" ? "Dhaka, Bangladesh" : ""
                 });
                 setShowAddTeam(true);
               }}
               className="flex items-center gap-2 bg-[#0B5D3F] text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#0a5237] shadow-sm transition-all"
             >
               <Plus size={16} /> Add Member
             </button>
           </div>

           {/* Category Filter Pills */}
           <div className="flex items-center gap-2 flex-wrap mb-6 border-b border-gray-100 pb-4">
             {[
               { id: "All", label: "All Members" },
               { id: "Founder", label: "Founders" },
               { id: "Board", label: "Board Members" },
               { id: "BD", label: "Bangladesh Team" },
               { id: "USA", label: "USA Team" },
               { id: "Global", label: "Global Team" },
               { id: "Advisor", label: "Advisors" }
             ].map(({ id, label }) => {
               const count = id === "All" ? teamMembers.length : teamMembers.filter(m => m.category === id).length;
               return (
                 <button
                   key={id}
                   type="button"
                   onClick={() => setTeamCategoryFilter(id)}
                   className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                     teamCategoryFilter === id
                       ? "bg-[#0B5D3F] text-white shadow-sm"
                       : "bg-gray-100 text-gray-600 hover:bg-gray-200/80"
                   }`}
                 >
                   <span>{label}</span>
                   <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                     teamCategoryFilter === id ? "bg-white/20 text-white" : "bg-white text-gray-500 border border-gray-200"
                   }`}>
                     {count}
                   </span>
                 </button>
               );
             })}
           </div>

           <AnimatePresence>
             {showAddTeam && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mb-6 bg-[#F6FBF8] p-5 rounded-xl border border-[#4CAF50]/30 overflow-hidden">
                  <div className="flex items-center justify-between mb-4 border-b border-gray-200/60 pb-2">
                    <h5 className="font-bold text-gray-800 text-sm">
                      {editingTeamId !== null ? "Edit Team Member" : "Add New Team Member"}
                    </h5>
                    <span className="text-xs text-gray-400">All fields are editable & live-synced</span>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="text-xs font-bold text-gray-600 mb-1.5 block">Name</label>
                      <input type="text" value={teamFormData.name || ""} onChange={e => setTeamFormData({ ...teamFormData, name: e.target.value })} placeholder="Full Name" className="w-full px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-600 mb-1.5 block">Role</label>
                      <input type="text" value={teamFormData.role || ""} onChange={e => setTeamFormData({ ...teamFormData, role: e.target.value })} placeholder="e.g. Country Director, USA" className="w-full px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-600 mb-1.5 block">Location (Country / City)</label>
                      <input type="text" value={teamFormData.country || ""} onChange={e => setTeamFormData({ ...teamFormData, country: e.target.value })} placeholder="e.g. New York, USA or Washington D.C." className="w-full px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-600 mb-1.5 block">Category</label>
                      <select value={teamFormData.category || "Global"} onChange={e => setTeamFormData({ ...teamFormData, category: e.target.value as any })} className="w-full px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]">
                        <option value="Founder">Founder</option>
                        <option value="Board">Board Member / Governance</option>
                        <option value="BD">Bangladesh Team</option>
                        <option value="USA">USA Team</option>
                        <option value="Global">Global Team</option>
                        <option value="Advisor">Advisor</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <ImageUploadField
                        label="Team Member Photo (Portrait Showcase)"
                        value={teamFormData.img || ""}
                        onChange={(url) => setTeamFormData({ ...teamFormData, img: url })}
                        folder="team"
                        aspectRatio="portrait"
                        helpText="Upload a portrait photo or profile picture (4:5 or 3:4 ratio recommended). The face will be framed naturally without cutting off the head."
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-600 mb-1.5 block">Photo Framing Focus</label>
                      <select
                        value={teamFormData.imagePosition || "top"}
                        onChange={e => setTeamFormData({ ...teamFormData, imagePosition: e.target.value as any })}
                        className="w-full px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]"
                      >
                        <option value="top">Top (Recommended for headshots & portraits — ensures head is never cut off)</option>
                        <option value="center">Center</option>
                        <option value="bottom">Bottom</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-xs font-bold text-gray-600 mb-1.5 block">Tags (Comma separated)</label>
                      <input type="text" value={teamFormData.tags?.join(", ") || ""} onChange={e => setTeamFormData({ ...teamFormData, tags: e.target.value.split(",").map(t => t.trim()).filter(Boolean) })} placeholder="e.g. Climate Policy, North America, Sustainability" className="w-full px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-600 mb-1.5 block">LinkedIn URL</label>
                      <input type="url" value={teamFormData.linkedin || ""} onChange={e => setTeamFormData({ ...teamFormData, linkedin: e.target.value })} placeholder="https://linkedin.com/in/..." className="w-full px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-600 mb-1.5 block">Email Address</label>
                      <input type="email" value={teamFormData.email || ""} onChange={e => setTeamFormData({ ...teamFormData, email: e.target.value })} placeholder="name@esnglobal.org" className="w-full px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-xs font-bold text-gray-600 mb-1.5 block">Bio</label>
                      <textarea rows={2} value={teamFormData.bio || ""} onChange={e => setTeamFormData({ ...teamFormData, bio: e.target.value })} placeholder="Brief biography and background..." className="w-full px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={handleSaveTeam} className="bg-[#0B5D3F] text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#0a5237]">Save Member</button>
                    <button onClick={() => setShowAddTeam(false)} className="px-4 py-2 text-gray-500 font-semibold text-sm hover:bg-gray-100 rounded-xl">Cancel</button>
                  </div>
                </motion.div>
             )}
           </AnimatePresence>

           {(() => {
             const displayedMembers = teamCategoryFilter === "All"
               ? teamMembers
               : teamMembers.filter(t => t.category === teamCategoryFilter);

             if (displayedMembers.length === 0) {
               return (
                 <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50/50">
                   <Users size={36} className="mx-auto text-gray-300 mb-2" />
                   <p className="text-sm font-bold text-gray-600">
                     No members in {teamCategoryFilter === "USA" ? "USA Team" : teamCategoryFilter === "BD" ? "Bangladesh Team" : teamCategoryFilter} yet.
                   </p>
                   <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">
                     Click below to add your first member to this category.
                   </p>
                   <button
                     onClick={() => {
                       setEditingTeamId(null);
                       setTeamFormData({
                         category: (teamCategoryFilter as any),
                         tags: [],
                         img: "",
                         country: teamCategoryFilter === "USA" ? "United States" : teamCategoryFilter === "BD" ? "Dhaka, Bangladesh" : ""
                       });
                       setShowAddTeam(true);
                     }}
                     className="mt-4 inline-flex items-center gap-1.5 bg-[#0B5D3F] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#0a5237]"
                   >
                     <Plus size={14} /> Add {teamCategoryFilter === "USA" ? "USA Team Member" : "Member"}
                   </button>
                 </div>
               );
             }

             return (
               <div className="grid md:grid-cols-2 gap-3">
                 {displayedMembers.map(t => (
                   <div key={t.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:border-[#4CAF50]/30 transition-all bg-white hover:shadow-sm">
                     <div className="flex items-center gap-4 min-w-0">
                       <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 overflow-hidden border border-gray-100">
                         {t.img ? (
                           <img src={t.img} alt={t.name} className="w-full h-full object-cover" />
                         ) : (
                           <Users size={20} className="text-gray-400" />
                         )}
                       </div>
                       <div className="min-w-0">
                         <div className="flex items-center gap-2 flex-wrap">
                           <h5 className="font-bold text-gray-900 text-sm truncate">{t.name}</h5>
                           <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                             t.category === "USA"
                               ? "bg-blue-50 text-blue-700 border border-blue-200"
                               : t.category === "BD"
                               ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                               : t.category === "Founder"
                               ? "bg-amber-50 text-amber-700 border border-amber-200"
                               : t.category === "Board"
                               ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
                               : t.category === "Advisor"
                               ? "bg-purple-50 text-purple-700 border border-purple-200"
                               : "bg-gray-100 text-gray-600 border border-gray-200"
                           }`}>
                             {t.category === "USA" ? "USA Team" : t.category === "BD" ? "Bangladesh Team" : t.category}
                           </span>
                         </div>
                         <p className="text-xs text-[#0B5D3F] font-semibold truncate">{t.role}</p>
                         {t.country && <p className="text-[11px] text-gray-400 truncate">{t.country}</p>}
                       </div>
                     </div>
                     <div className="flex gap-1.5 shrink-0 ml-2">
                       <button onClick={() => { setEditingTeamId(t.id); setTeamFormData(t); setShowAddTeam(true); }} className="p-2 text-gray-400 hover:text-[#0B5D3F] hover:bg-gray-50 rounded-lg transition-colors"><Edit3 size={16} /></button>
                       <button onClick={() => handleDeleteTeam(t.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                     </div>
                   </div>
                 ))}
               </div>
             );
           })()}
        </div>
       )}

      {activeTab === "vision" && (
        <div className="bg-white rounded-2xl p-6 border border-gray-100 space-y-8">
          <div>
            <h4 className="font-bold text-gray-900 mb-4 border-b pb-2">Mission Steps</h4>
            {visionData.missionItems.map((item, index) => (
              <div key={item.id} className="grid md:grid-cols-3 gap-4 mb-4 items-start">
                <div className="md:col-span-1">
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">Mission {index + 1} Title</label>
                  <input type="text" value={item.title} onChange={e => {
                    const newItems = [...visionData.missionItems];
                    newItems[index].title = e.target.value;
                    setVisionData({ ...visionData, missionItems: newItems });
                  }} className="w-full px-4 py-2 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">Description</label>
                  <textarea rows={2} value={item.description} onChange={e => {
                    const newItems = [...visionData.missionItems];
                    newItems[index].description = e.target.value;
                    setVisionData({ ...visionData, missionItems: newItems });
                  }} className="w-full px-4 py-2 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
                </div>
              </div>
            ))}
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-4 border-b pb-2">Vision Goals</h4>
            {visionData.visionItems.map((item, index) => (
              <div key={item.id} className="grid md:grid-cols-3 gap-4 mb-4 items-start">
                <div className="md:col-span-1">
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">Vision {index + 1} Title</label>
                  <input type="text" value={item.title} onChange={e => {
                    const newItems = [...visionData.visionItems];
                    newItems[index].title = e.target.value;
                    setVisionData({ ...visionData, visionItems: newItems });
                  }} className="w-full px-4 py-2 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">Description</label>
                  <textarea rows={2} value={item.description} onChange={e => {
                    const newItems = [...visionData.visionItems];
                    newItems[index].description = e.target.value;
                    setVisionData({ ...visionData, visionItems: newItems });
                  }} className="w-full px-4 py-2 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
                </div>
              </div>
            ))}
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-4 border-b pb-2">Mega Vision Card</h4>
            <div className="grid gap-4">
              <div>
                <label className="text-xs font-bold text-gray-600 mb-1.5 block">Mega Vision Title</label>
                <input type="text" value={visionData.megaVisionTitle} onChange={e => setVisionData({ ...visionData, megaVisionTitle: e.target.value })} className="w-full px-4 py-2 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 mb-1.5 block">Description</label>
                <textarea rows={2} value={visionData.megaVisionDescription} onChange={e => setVisionData({ ...visionData, megaVisionDescription: e.target.value })} className="w-full px-4 py-2 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
              </div>
            </div>
          </div>

          <button onClick={handleSaveVision} disabled={isSaving} className="mt-4 flex items-center gap-2 bg-[#0B5D3F] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#0a5237] transition-colors disabled:opacity-50">
            <Save size={18} /> {isSaving ? "Saving..." : "Save Vision & Mission"}
          </button>
        </div>
      )}

      {activeTab === "presence" && (
        <div className="bg-white rounded-2xl p-6 border border-gray-100 space-y-8">
          <div>
            <label className="text-xs font-bold text-gray-600 mb-1.5 block">Global Presence Description</label>
            <textarea rows={3} value={presenceData.description} onChange={e => setPresenceData({ ...presenceData, description: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-4 border-b pb-2">Regions</h4>
            <div className="grid md:grid-cols-2 gap-4">
              {presenceData.regions.map((region, index) => (
                <div key={region.id} className="p-4 border border-gray-200 rounded-xl bg-[#F6FBF8]">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-gray-600 mb-1.5 block">Region Name</label>
                      <input type="text" value={region.region} onChange={e => {
                        const newRegions = [...presenceData.regions];
                        newRegions[index].region = e.target.value;
                        setPresenceData({ ...presenceData, regions: newRegions });
                      }} className="w-full px-3 py-2 rounded-lg bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-600 mb-1.5 block">Count Text</label>
                      <input type="text" value={region.countries} onChange={e => {
                        const newRegions = [...presenceData.regions];
                        newRegions[index].countries = e.target.value;
                        setPresenceData({ ...presenceData, regions: newRegions });
                      }} className="w-full px-3 py-2 rounded-lg bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-4 border-b pb-2">Latest Milestone Card</h4>
            <div className="mb-4">
              <ImageUploadField
                label="Section Photo"
                value={presenceData.image || ""}
                onChange={(url) => setPresenceData({ ...presenceData, image: url })}
                folder="about"
                aspectRatio="portrait"
                compact
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-600 mb-1.5 block">Milestone Title</label>
                <input type="text" value={presenceData.milestoneTitle} onChange={e => setPresenceData({ ...presenceData, milestoneTitle: e.target.value })} className="w-full px-4 py-2 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 mb-1.5 block">Location & Date</label>
                <input type="text" value={presenceData.milestoneLocationDate} onChange={e => setPresenceData({ ...presenceData, milestoneLocationDate: e.target.value })} className="w-full px-4 py-2 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 mb-1.5 block">Goal Text</label>
                <input type="text" value={presenceData.milestoneGoal} onChange={e => setPresenceData({ ...presenceData, milestoneGoal: e.target.value })} className="w-full px-4 py-2 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 mb-1.5 block">Progress % (0-100)</label>
                <input type="number" min="0" max="100" value={presenceData.milestoneProgress} onChange={e => setPresenceData({ ...presenceData, milestoneProgress: Number(e.target.value) })} className="w-full px-4 py-2 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]" />
              </div>
            </div>
          </div>

          <button onClick={handleSavePresence} disabled={isSaving} className="mt-4 flex items-center gap-2 bg-[#0B5D3F] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#0a5237] transition-colors disabled:opacity-50">
            <Save size={18} /> {isSaving ? "Saving..." : "Save Global Presence"}
          </button>
        </div>
      )}

      {/* AWARDS & RECOGNITION TAB */}
      {activeTab === "awards" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
            <div>
              <div className="text-xs font-bold text-[#4CAF50] uppercase tracking-wider mb-1">Live Synchronized</div>
              <h4 className="font-bold text-gray-900 text-lg">International Awards & Recognitions ({awards.length})</h4>
              <p className="text-xs text-gray-500">
                Manage global awards shown on the website (`/awards`). Changes automatically update the "International Awards" counter.
              </p>
            </div>
            <button
              onClick={() => {
                setEditingAwardId(null);
                setAwardFormData({
                  year: new Date().getFullYear().toString(),
                  category: "Science & Innovation",
                  title: "",
                  org: "",
                  img: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600"
                });
                setShowAddAward(true);
              }}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#0B5D3F] hover:bg-[#0a5237] text-white text-xs font-bold rounded-xl transition-all shadow-sm"
            >
              <Plus size={14} /> Add New Award
            </button>
          </div>

          {/* Awards Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {awards.map((award) => (
              <div key={award.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="relative h-40 bg-gray-100 overflow-hidden">
                    <img src={award.img} alt={award.title} className="w-full h-full object-cover" />
                    <div className="absolute top-3 left-3 bg-[#D6A95A] text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">
                      {award.year}
                    </div>
                  </div>
                  <div className="p-5">
                    <span className="text-[11px] font-bold text-[#4CAF50] uppercase tracking-wider block mb-1">
                      {award.category}
                    </span>
                    <h5 className="font-bold text-gray-900 text-base mb-1">{award.title}</h5>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <Award size={13} className="text-[#0B5D3F]" /> {award.org}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-2 border-t border-gray-50 flex items-center justify-between gap-2">
                  <button
                    onClick={() => {
                      setEditingAwardId(award.id);
                      setAwardFormData({ ...award });
                      setShowAddAward(true);
                    }}
                    className="flex-1 py-1.5 px-3 bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1"
                  >
                    <Edit3 size={12} /> Edit
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete award "${award.title}"?`)) {
                        handleDeleteAward(award.id);
                      }
                    }}
                    className="py-1.5 px-3 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1"
                  >
                    <Trash2 size={12} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add / Edit Award Modal */}
          <AnimatePresence>
            {showAddAward && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-gray-100 shadow-2xl max-h-[90vh] overflow-y-auto"
                >
                  <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-5">
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">
                        {editingAwardId !== null ? "Edit International Award" : "Add International Award"}
                      </h4>
                      <p className="text-xs text-gray-400">Award details will sync to the public /awards page.</p>
                    </div>
                    <button
                      onClick={() => setShowAddAward(false)}
                      className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center font-bold text-sm"
                    >
                      &times;
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-bold text-gray-700 mb-1 block">Year *</label>
                        <input
                          type="text"
                          value={awardFormData.year || ""}
                          onChange={(e) => setAwardFormData({ ...awardFormData, year: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm font-bold focus:outline-none focus:border-[#4CAF50]"
                          placeholder="2026"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-gray-700 mb-1 block">Category *</label>
                        <input
                          type="text"
                          value={awardFormData.category || ""}
                          onChange={(e) => setAwardFormData({ ...awardFormData, category: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm font-medium focus:outline-none focus:border-[#4CAF50]"
                          placeholder="Science & Innovation"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-700 mb-1 block">Award Title *</label>
                      <input
                        type="text"
                        value={awardFormData.title || ""}
                        onChange={(e) => setAwardFormData({ ...awardFormData, title: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm font-bold focus:outline-none focus:border-[#4CAF50]"
                        placeholder="e.g. UNEP Champions of the Earth"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-700 mb-1 block">Issuing Organization *</label>
                      <input
                        type="text"
                        value={awardFormData.org || ""}
                        onChange={(e) => setAwardFormData({ ...awardFormData, org: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm font-medium focus:outline-none focus:border-[#4CAF50]"
                        placeholder="e.g. United Nations Environment Programme"
                      />
                    </div>

                    <div>
                      <ImageUploadField
                        label="Award Badge / Event Image"
                        value={awardFormData.img || ""}
                        onChange={(url) => setAwardFormData({ ...awardFormData, img: url })}
                        folder="awards_images"
                        aspectRatio="video"
                        helpText="Upload an image or paste a photo URL"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-100 mt-6">
                    <button
                      onClick={() => setShowAddAward(false)}
                      className="px-4 py-2 rounded-xl border border-gray-200 text-gray-600 font-bold text-xs hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveAward}
                      className="px-5 py-2 rounded-xl bg-[#0B5D3F] hover:bg-[#0a5237] text-white font-bold text-xs flex items-center gap-1.5 shadow"
                    >
                      <Save size={13} /> Save Award & Sync Count
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
