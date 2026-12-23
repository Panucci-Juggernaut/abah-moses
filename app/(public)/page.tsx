import {
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  Code,
  Download,
  Layers,
  Mail,
  MapPin,
  Palette,
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import styles from "./page.module.css";

// Placeholder content to preview the theme. Replace with real copy.

const stats = [
  { value: "5+", label: "Years of experience" },
  { value: "40+", label: "Projects delivered" },
  { value: "20+", label: "Happy clients" },
];

const services = [
  {
    icon: Palette,
    title: "Design",
    body: "Interfaces and brand identities that are clear, bold and memorable.",
  },
  {
    icon: Code,
    title: "Development",
    body: "Fast, accessible websites and apps built with modern tools.",
  },
  {
    icon: Layers,
    title: "Strategy",
    body: "Turning goals into a plan, from first sketch to launch.",
  },
];

const projects = [
  { title: "Project One", tag: "Web App", year: "2026" },
  { title: "Project Two", tag: "Branding", year: "2025" },
  { title: "Project Three", tag: "E-commerce", year: "2025" },
  { title: "Project Four", tag: "Mobile", year: "2024" },
];

const skills = ["TypeScript", "React", "Next.js", "Tailwind CSS", "Figma", "Node.js"];

export default function Home() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <Badge variant="outline" className={styles.badge}>
          <span className={styles.badgeDot} />
          Available for new projects
        </Badge>
        <h1 className={styles.heroTitle}>
          Hi, I&apos;m Abah Moses. I build <span className={styles.highlight}>bold</span> digital
          experiences.
        </h1>
        <p className={styles.heroIntro}>
          A short introduction goes here: what you do, who you do it for, and what makes your work
          different.
        </p>
        <div className={styles.heroActions}>
          <Button size="lg" nativeButton={false} render={<a href="#work" />}>
            View my work <ArrowRight data-icon="inline-end" />
          </Button>
          <Button size="lg" variant="outline" nativeButton={false} render={<a href="#" />}>
            <Download data-icon="inline-start" /> Download CV
          </Button>
        </div>
      </section>

      <Card className={styles.stats}>
        {stats.map((s) => (
          <CardContent key={s.label} className={styles.stat}>
            <p className={styles.statValue}>{s.value}</p>
            <p className={styles.statLabel}>{s.label}</p>
          </CardContent>
        ))}
      </Card>

      <section className={styles.section}>
        <SectionHeading eyebrow="What I do" title="Services" />
        <div className={styles.services}>
          {services.map(({ icon: Icon, title, body }) => (
            <Card key={title} className={styles.hoverCard}>
              <CardHeader>
                <span className={styles.serviceIcon}>
                  <Icon />
                </span>
                <CardTitle className={styles.serviceTitle}>{title}</CardTitle>
                <CardDescription>{body}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section id="work" className={styles.section}>
        <SectionHeading eyebrow="Selected work" title="Projects" />
        <div className={styles.projects}>
          {projects.map((p) => (
            <a key={p.title} href="#" className={styles.projectLink}>
              <Card className={styles.hoverCard}>
                <div className={styles.projectImage} />
                <CardHeader>
                  <CardTitle>{p.title}</CardTitle>
                  <CardDescription>
                    {p.tag} · {p.year}
                  </CardDescription>
                </CardHeader>
                <ArrowUpRight className={styles.projectArrow} />
              </Card>
            </a>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <SectionHeading eyebrow="Toolbox" title="Skills" />
        <div className={styles.skills}>
          {skills.map((s) => (
            <Badge key={s} variant="secondary" className={styles.skill}>
              {s}
            </Badge>
          ))}
        </div>
      </section>

      <Card className={styles.contact}>
        <CardContent className={styles.contactGrid}>
          <div>
            <SectionHeading eyebrow="Get in touch" title="Let's work together" />
            <p className={styles.muted}>
              Have a project in mind? Send a message and I&apos;ll get back to you.
            </p>
            <div className={styles.contactDetails}>
              <p>
                <Mail /> hello@example.com
              </p>
              <p>
                <MapPin /> Your City, Country
              </p>
            </div>
          </div>

          <form>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">Name</FieldLabel>
                <Input id="name" placeholder="Jane Doe" />
              </Field>
              <Field data-invalid>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input id="email" type="email" placeholder="jane@example.com" aria-invalid />
                <FieldError>Example error: please enter a valid email.</FieldError>
              </Field>
              <Field>
                <FieldLabel htmlFor="message">Message</FieldLabel>
                <Textarea id="message" rows={4} placeholder="Tell me about your project..." />
              </Field>
              <Button size="lg" type="button">
                Send message
              </Button>
              <Alert>
                <CircleCheck />
                <AlertTitle>Example success</AlertTitle>
                <AlertDescription>Your message was sent.</AlertDescription>
              </Alert>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>

      <Separator />
      <footer className={styles.footer}>© 2026 Abah Moses. All rights reserved.</footer>
    </div>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className={styles.heading}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 className={styles.headingTitle}>{title}</h2>
    </div>
  );
}
