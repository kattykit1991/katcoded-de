export type RoadmapStatus = "ideas" | "planned" | "in-progress" | "done";
type RoadmapDate = `${number}-${number}-${number}`;

export interface RoadmapProject {
  name: string;
  color: string;
}

export interface RoadmapRecord<ProjectId extends string = string> {
  id: string;
  projectId: ProjectId;
  title: string;
  description: string;
  status: RoadmapStatus;
  order: number;
  published: boolean;
  archived: boolean;
  completedAt?: RoadmapDate;
  archivedAt?: RoadmapDate;
  links?: { label: string; href: `https://${string}` | `/${string}` }[];
}

export type PublicRoadmapEntry = Omit<RoadmapRecord, "published"> & {
  project: RoadmapProject;
};
