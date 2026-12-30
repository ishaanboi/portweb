import { ACHIEVEMENTS, EDUCATION } from "@/data/constants";
import { SectionHeader } from "./section-header";
import { Badge } from "../ui/badge";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const cardClassName =
  "bg-card text-card-foreground border-border hover:border-primary/20 transition-colors duration-300 shadow-sm hover:shadow-md";

const Reveal = ({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay, ease: "easeOut" }}
    viewport={{ once: true, margin: "-50px" }}
  >
    {children}
  </motion.div>
);

const EducationSection = () => {
  return (
    <SectionWrapper className="flex flex-col items-center justify-center py-20 z-10">
      <div className="w-full max-w-4xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="education"
          title={
            <>
              Education &amp; <br className="md:hidden" />
              Achievements
            </>
          }
          className="mb-12 md:mb-20 mt-0"
        />

        <div className="flex flex-col gap-8 md:gap-12 relative">
          <Reveal>
            <Card className={cardClassName}>
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-1">
                    <CardTitle className="text-xl font-bold tracking-tight">
                      {EDUCATION.degree}
                    </CardTitle>
                    <div className="text-base font-medium text-muted-foreground">
                      {EDUCATION.institution}
                    </div>
                  </div>
                  <Badge
                    variant="secondary"
                    className="w-fit font-mono text-xs font-normal"
                  >
                    {EDUCATION.startDate} - {EDUCATION.endDate}
                  </Badge>
                </div>
              </CardHeader>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <Card className={cardClassName}>
              <CardHeader className="pb-3">
                <CardTitle className="text-xl font-bold tracking-tight">
                  Hackathons
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-outside ml-4 space-y-2 text-base text-muted-foreground leading-relaxed">
                  {ACHIEVEMENTS.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default EducationSection;
