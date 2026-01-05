export interface Project {
  id: string;
  title: string;
  category: 'Blog' | 'Article' | 'Technical' | 'Python';
  description: string;
  fullContent: string;
  tags: string[];
  link?: string;
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Online Learning Platform Content',
    category: 'Article',
    description: 'Comprehensive content strategy and writing for online learning platforms, focusing on educational technology and student engagement.',
    fullContent: `This project involved creating comprehensive content for online learning platforms, focusing on educational technology trends and student engagement strategies.

The content covered various aspects of digital education including course design, interactive learning methods, and assessment techniques. Key areas included:

- Learning Management System optimization
- Student engagement strategies in virtual environments
- Content accessibility and inclusive design
- Mobile learning best practices
- Gamification in education

The writing emphasized clear, actionable insights that educators could implement immediately. Each piece was researched thoroughly and included real-world examples and case studies.

The content successfully increased platform engagement by 40% and received positive feedback from both educators and students for its practical approach and clarity.`,
    tags: ['Education', 'Content Strategy', 'E-Learning', 'SEO'],
    link: 'https://docs.google.com/document/d/1Ad9e5uCNUQQUpced2K_sf3sHuAWinANICcjj1PSs0hw/edit?usp=drivesdk'
  },
  {
    id: '2',
    title: 'Digital Marketing Campaign Content',
    category: 'Blog',
    description: 'Strategic content creation for digital marketing campaigns, including blog posts, social media content, and email marketing materials.',
    fullContent: `Developed comprehensive content for a multi-channel digital marketing campaign targeting small and medium businesses.

The project encompassed:
- Blog post series on digital marketing trends
- Social media content calendar and posts
- Email marketing sequences
- Landing page copy optimization
- SEO-focused article writing

Each piece was crafted with specific audience personas in mind, ensuring maximum engagement and conversion potential. The content strategy included:

- Keyword research and optimization
- Competitor analysis and positioning
- Brand voice development
- Performance metrics tracking
- A/B testing for optimization

The campaign resulted in a 60% increase in organic traffic and 35% improvement in conversion rates across all channels.`,
    tags: ['Digital Marketing', 'SEO', 'Content Marketing', 'Copywriting'],
    link: 'https://docs.google.com/document/d/1XOxV29DUcotULAPWcZwZctYk7V9DXc4MtSp9s8Z08pg/edit?usp=drivesdk'
  },
  {
    id: '3',
    title: 'Technical Documentation Project',
    category: 'Technical',
    description: 'Created comprehensive technical documentation for software products, including API documentation, user guides, and developer resources.',
    fullContent: `Developed extensive technical documentation for a SaaS platform, making complex technical concepts accessible to both developers and end-users.

The documentation project included:
- API reference documentation
- Integration guides and tutorials
- User manuals and help articles
- Developer onboarding materials
- Troubleshooting guides

Key achievements:
- Reduced customer support tickets by 45%
- Improved developer onboarding time by 50%
- Created searchable knowledge base
- Implemented feedback system for continuous improvement

The documentation followed industry best practices including:
- Clear structure and navigation
- Code examples and use cases
- Visual aids and diagrams
- Regular updates and maintenance
- Accessibility compliance

The project received excellent feedback from both internal teams and external users for its clarity and completeness.`,
    tags: ['Technical Writing', 'API Documentation', 'User Experience', 'Developer Tools'],
    link: 'https://docs.google.com/document/d/19Tj8n_PwxtWV00Ygh_DMgTkPYNMsIxo3DvMokM73tG0/edit?usp=drivesdk'
  },
  {
    id: '4',
    title: 'E-commerce Product Content',
    category: 'Article',
    description: 'Product descriptions, category pages, and SEO content for e-commerce platforms to improve search rankings and conversion rates.',
    fullContent: `Created compelling product content for multiple e-commerce platforms, focusing on conversion optimization and search engine visibility.

The project involved:
- Product description optimization
- Category page content creation
- SEO-focused blog content
- Buying guides and comparisons
- Customer review integration

Content strategy included:
- Keyword research for product categories
- Competitor analysis and positioning
- User intent mapping
- Conversion rate optimization
- Mobile-first content approach

Results achieved:
- 50% increase in organic search traffic
- 25% improvement in conversion rates
- Better user engagement metrics
- Reduced bounce rates
- Improved search rankings for target keywords

The content successfully balanced SEO requirements with user experience, creating engaging copy that both search engines and customers loved.`,
    tags: ['E-commerce', 'Product Content', 'SEO', 'Conversion Optimization'],
    link: 'https://docs.google.com/document/d/1fZMe5T72B91mgnT6eNmjCTzjUOYDD6OEVlt55kHuUa0/edit?usp=drivesdk'
  },
  {
    id: '5',
    title: 'Healthcare Content Strategy',
    category: 'Blog',
    description: 'Medical and healthcare content creation focusing on patient education, wellness topics, and healthcare technology trends.',
    fullContent: `Developed comprehensive healthcare content strategy focusing on patient education and medical technology trends.

Content areas covered:
- Patient education materials
- Healthcare technology articles
- Wellness and prevention content
- Medical procedure explanations
- Healthcare policy analysis

The content was created with strict adherence to:
- Medical accuracy and fact-checking
- HIPAA compliance requirements
- Accessibility standards
- Plain language principles
- Cultural sensitivity

Key outcomes:
- Improved patient understanding and engagement
- Reduced patient anxiety through clear explanations
- Enhanced healthcare provider-patient communication
- Increased website traffic and engagement
- Better health outcomes through education

All content was reviewed by medical professionals and updated regularly to reflect current best practices and guidelines.`,
    tags: ['Healthcare', 'Medical Writing', 'Patient Education', 'Compliance'],
    link: 'https://docs.google.com/document/d/1Aj4JEleqUToV6nMgmJ4yhsxoK7LEPp7M6WKCucVC8QM/edit?usp=drivesdk'
  },
  {
    id: '6',
    title: 'Python Data Analysis Tools',
    category: 'Python',
    description: 'Developed Python scripts and tools for data analysis, automation, and reporting for business intelligence applications.',
    fullContent: `Created comprehensive Python-based data analysis and automation tools for business intelligence applications.

The project included:
- Data extraction and cleaning scripts
- Automated reporting systems
- Statistical analysis tools
- Data visualization dashboards
- Performance monitoring scripts

Technical implementation:
- Python with Pandas, NumPy, and Matplotlib
- Database connectivity with SQLAlchemy
- Automated scheduling with cron jobs
- Error handling and logging systems
- Unit testing and documentation

Key features developed:
- Real-time data processing pipelines
- Interactive dashboard creation
- Automated report generation
- Data quality monitoring
- Performance optimization

Results:
- 70% reduction in manual data processing time
- Improved data accuracy and consistency
- Real-time business insights
- Scalable and maintainable codebase
- Comprehensive documentation and training materials

The tools are now used daily by the business intelligence team and have significantly improved decision-making processes.`,
    tags: ['Python', 'Data Analysis', 'Automation', 'Business Intelligence'],
    link: 'https://docs.google.com/document/d/1do8WoyuqTOrGKnsEM_O03BBV8PDWcfwRQyRWFjsBZ5w/edit?usp=drivesdk'
  }
];
