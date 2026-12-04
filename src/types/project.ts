export type ProjectRubric = "software" | "product-design" | "games";
export type DevelopmentMethod = "hand-coded" | "ai-assisted" | "ai-collaborative" | "ai-built";

type ProjectStatus =
  | "Live"
  | "Fertiggestellte, erweiterbare Basis"
  | "Abgeschlossen"
  | "Früher Prototyp"
  | "In Entwicklung"
  | "Konzeptphase";

interface ProjectProfile {
  id: string;
  title: string;
  shortDescription: string;
  description: string[];
  contribution: string[];
  rubric: ProjectRubric;
  kinds: string[];
  learningProject: boolean;
  status: ProjectStatus;
  version?: string;
  githubUrl?: string;
  websiteUrl?: string;
  published: boolean;
}

// Ein Konzept führt kreative Schwerpunkte auf. Eine geplante Engine ist keine eingesetzte Technologie.
export type Project = ProjectProfile & (
  | {
      development: DevelopmentMethod;
      technologies: string[];
    }
  | {
      development: "concept";
      creativeFocus: string[];
      plannedEngine: string;
    }
);
