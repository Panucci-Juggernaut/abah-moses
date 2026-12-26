import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Footer from "@/components/layout/footer";
import ProfilePhoto from "@/components/layout/profile-photo";
import ProjectExplorer from "@/components/projects/project-explorer";
import { GITHUB_URL, LINKEDIN_URL, PROFILE_PHOTO } from "@/lib/constants";
import { featuredProjects } from "@/lib/constants/projects";
import styles from "./page.module.css";

// Content sourced from https://github.com/Argent14 (profile README and repositories).

const services = [
  {
    title: "Dashboards and reporting",
    body: "Executive-level Power BI dashboards with clear KPIs, drill-downs and bookmark navigation.",
    skills: ["Power BI", "DAX", "Dashboard Design", "Data Visualization", "Excel"],
  },
  {
    title: "Data modeling and SQL",
    body: "Clean star-schema models, Power Query transformations, DAX measures and SQL analysis with CTEs and window functions.",
    skills: ["SQL", "Power Query", "Data Modeling", "ETL", "GitHub"],
  },
  {
    title: "Business insights",
    body: "Financial, customer and risk analytics that turn raw data into recommendations teams can act on.",
    skills: ["Business Intelligence", "Data Storytelling"],
  },
  {
    title: "What I'm learning next",
    body: "I'm expanding from reporting into the engineering and product work behind it.",
    skills: [
      "Microsoft Fabric",
      "Data Engineering",
      "Analytics Engineering",
      "Enterprise BI Solutions",
      "Product Management",
    ],
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div>
          <h1 className={styles.heroTitle}>
            I&apos;m Moses Abah. I find where businesses lose money.
          </h1>
          <p className={styles.heroIntro}>
            Bad credit, churned customers, discounts, late deliveries. I&apos;m a Microsoft
            Certified Power BI Data Analyst (PL-300) who traces losses like these with dashboards,
            data models and SQL.
          </p>
          <div className={styles.heroActions}>
            <Button className={styles.action} nativeButton={false} render={<a href="#contact" />}>
              Get in touch
            </Button>
            <Button
              variant="outline"
              className={styles.action}
              nativeButton={false}
              render={<a href={GITHUB_URL} target="_blank" rel="noreferrer" />}
            >
              GitHub profile
            </Button>
          </div>
        </div>
        <ProfilePhoto src={PROFILE_PHOTO} name="Moses Abah" />
      </section>

      <section id="work" className={styles.section}>
        <h2 className={styles.sectionTitle}>Case studies</h2>
        <ProjectExplorer projects={featuredProjects} />
        <Button
          variant="outline"
          className={styles.projectsLink}
          nativeButton={false}
          render={<Link href="/projects" />}
        >
          Open the projects page
        </Button>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>What I can do for you</h2>
        {services.map((s) => (
          <div key={s.title} className={styles.service}>
            <h3 className={styles.serviceTitle}>{s.title}</h3>
            <div>
              <p className={styles.serviceBody}>{s.body}</p>
              <p className={styles.serviceSkills}>{s.skills.join(", ")}</p>
            </div>
          </div>
        ))}
      </section>

      <section id="contact" className={styles.contact}>
        <div>
          <h2 className={styles.contactTitle}>Tell me what your data should be answering</h2>
          <p className={styles.contactIntro}>
            I&apos;m open to remote and freelance analytics projects, and happy to hear from
            recruiters, hiring managers and fellow data enthusiasts.
          </p>
          <div className={styles.actions}>
            <Button
              variant="outline"
              nativeButton={false}
              render={<a href={LINKEDIN_URL} target="_blank" rel="noreferrer" />}
            >
              LinkedIn
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<a href={GITHUB_URL} target="_blank" rel="noreferrer" />}
            >
              GitHub
            </Button>
          </div>
        </div>

        <form>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="name">Name</FieldLabel>
              <Input id="name" autoComplete="name" />
            </Field>
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input id="email" type="email" autoComplete="email" />
            </Field>
            <Field>
              <FieldLabel htmlFor="message">Message</FieldLabel>
              <Textarea
                id="message"
                rows={4}
                placeholder="What data do you have, and what do you need to know?"
              />
            </Field>
            <Button className={styles.action} type="button">
              Send message
            </Button>
          </FieldGroup>
        </form>
      </section>

      <Footer />
    </div>
  );
}
