export interface CaseStudyTestimonial {
  quote: string;
  author: string;
  role: string;
  avatar?: string;
}

export interface CaseStudyFrontmatter {
  title: string;
  slug: string;
  description: string;
  id: string;
  sector: string;
  practice: string;
  outcome: string;
  metric: string;
  metricLabel: string;
  forum: string;
  year: string;
  date: string;
  image: string;
  pinned?: boolean;
  testimonial?: CaseStudyTestimonial;
}

export interface CaseStudy {
  slug: string;
  content: string;
  frontmatter: CaseStudyFrontmatter;
}
