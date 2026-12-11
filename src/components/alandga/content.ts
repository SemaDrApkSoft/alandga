import { BookOpen, Cpu, Globe2, PenLine, Layers3, Send, Network, ChartNoAxesCombined } from "lucide-react";

export const navigation = [
  { id: "technology", label: "Technology" },
  { id: "knowledge", label: "Knowledge" },
  { id: "impact", label: "Impact" },
  { id: "publishplug", label: "PublishPlug" },
  { id: "contact", label: "Contact" },
];

export const pillars = [
  { id: "technology", number: "01", title: "Technology", Icon: Cpu, description: "The platforms, tools, systems and innovations we use to create, manage, publish, distribute and commercialise knowledge.", link: "Built to enable" },
  { id: "knowledge", number: "02", title: "Knowledge", Icon: BookOpen, description: "The research, ideas, books, journals, learning resources and intellectual content we develop and bring to the world.", link: "Made to be shared" },
  { id: "impact", number: "03", title: "Impact", Icon: Globe2, description: "The difference that knowledge makes to individuals, organisations, industries and society.", link: "Measured by meaning" },
];

export const capabilities = [
  { title: "Create", description: "Give great ideas a place to begin.", Icon: PenLine },
  { title: "Manage", description: "Bring content and workflows together.", Icon: Layers3 },
  { title: "Publish", description: "Turn expertise into accessible content.", Icon: BookOpen },
  { title: "Distribute", description: "Reach the right people, everywhere.", Icon: Network },
  { title: "Commercialise", description: "Build lasting value from knowledge.", Icon: ChartNoAxesCombined },
];

export const knowledgeTypes = [
  { title: "Research", description: "Evidence that moves understanding forward." },
  { title: "Ideas", description: "Fresh perspectives. New possibilities." },
  { title: "Books", description: "Thoughtful work with a lasting life." },
  { title: "Journals", description: "A conversation that keeps evolving." },
  { title: "Learning resources", description: "Knowledge that becomes capability." },
];

export const audiences = [
  { title: "Individuals", description: "Opening minds and creating opportunities to grow." },
  { title: "Organisations", description: "Empowering better decisions and stronger capabilities." },
  { title: "Industries", description: "Moving practice forward through shared expertise." },
  { title: "Society", description: "Making knowledge a force for positive change." },
];

export const productFeatures = [
  { title: "Create", description: "From first idea to finished content.", Icon: PenLine },
  { title: "Publish", description: "Bring your work to the world.", Icon: BookOpen },
  { title: "Market", description: "Connect with the people who matter.", Icon: Send },
];