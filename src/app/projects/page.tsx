import ThemedIllustration from "@/components/layout/ThemedIllustration";
import { homeImages } from "@/lib/images";
import ProjectGallery from "@/components/projects/ProjectGallery";
import { projects } from "@/data/projects";
import styles from "./page.module.css";

export default async function ProjectsPage({ searchParams }: PageProps<"/projects">) {
  const { rubric } = await searchParams;
  const initialRubric =
    rubric === "software" || rubric === "product-design" || rubric === "games" ? rubric : "all";

  return (
    <>
      <section aria-labelledby="projects-title" className={styles.hero}>
        <div className={styles.layout}>
          <div className={styles.text}>
            <span className={styles.eyebrow}>✨ Code, Kreativität & Ideen</span>

            <h1 id="projects-title">Meine Projekte</h1>

            <p>
              Kleine und große Abenteuer zwischen Code, Kreativität und
              Blerpsis.
            </p>
          </div>

          <ThemedIllustration src={homeImages.projects} alt="" width={180} className={styles.image} sizes="180px" />
        </div>
      </section>

      <ProjectGallery
        key={initialRubric}
        initialRubric={initialRubric}
        projects={projects.filter((project) => project.published)}
      />
    </>
  );
}
