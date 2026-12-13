import React from "react";
import Badge from "./Badge";

interface AffiliationItem {
  id: string;
  label: string;
  href?: string;
  image?: string;
  emoji?: string;
}

interface AffiliationsSectionProps {
  affiliations: AffiliationItem[];
  coreTeam: AffiliationItem[];
  creatorOf: AffiliationItem[];
  volunteering?: AffiliationItem[];
}

const Row: React.FC<{ label: string; items: AffiliationItem[]; separator?: string }> = ({
  label,
  items,
  separator,
}) =>
  items.length === 0 ? null : (
    <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
      <span className="mr-0.5">{label}</span>
      {items.map((a, idx) => (
        <React.Fragment key={a.id}>
          <Badge href={a.href} image={a.image} emoji={a.emoji}>
            {a.label}
          </Badge>
          {separator && idx < items.length - 1 && (
            <span className="opacity-50">{separator}</span>
          )}
        </React.Fragment>
      ))}
    </p>
  );

const AffiliationsSection: React.FC<AffiliationsSectionProps> = ({
  affiliations,
  coreTeam,
  creatorOf,
  volunteering = [],
}) => {
  return (
    <section className="space-y-1.5 opacity-90">
      <Row label="Working at" items={affiliations} separator="/" />
      <Row label="Co-founder of" items={coreTeam} separator="/" />
      <Row label="Creator of" items={creatorOf} />
      <Row label="Volunteering at" items={volunteering} />
    </section>
  );
};

export default AffiliationsSection;
