import { Experience, SkillCategory, Project } from './types';

export const RESUME_SUMMARY = `
Nimish is a Data Engineer and Cloud AI Engineer with 10+ years of experience.
Specializes in Business Requirement Gathering, Data Pipeline Optimization, and Generative AI.
Certified Google Professional Data Engineer.
Key expertise includes AWS (S3, Lambda, Redshift, Glue, EMR), GCP (BigQuery, Vertex AI, Dataflow), and Apache Ecosystems (Spark, Iceberg, Hudi).
Extensive experience building RAG frameworks, fine-tuning LLMs (Gemini, Bedrock, GPT-4), and managing Vector DBs.
Previous experience at major financial institutions and tech giants.
Education: Masters in IT & Management (Expected 2025), Bachelors in Electronics (2014).
`;

export const EXPERIENCES: Experience[] = [
  {
    id: '1',
    role: 'Cloud AI Engineer',
    company: 'Global Financial Services Corp',
    period: 'Feb 2024 - Present',
    description: [
      'Built and maintained batch/stream data pipelines using AWS S3, Lambda, Redshift, and QuickSight.',
      'Designed ETL workflows using Talend for large datasets, improving data availability.',
      'Collaborated on ML solutions including conversational chatbots and RAG pipelines using AWS Bedrock and Titan models.',
      'Integrated Splunk into GenAI pipelines to monitor vector ingestion and API latency.',
      'Developed embedding pipelines using SageMaker and FAISS for semantic search.'
    ],
    techStack: ['AWS', 'GenAI', 'Bedrock', 'Talend', 'Python', 'RAG', 'Splunk']
  },
  {
    id: '2',
    role: 'Data Engineer',
    company: 'Leading Investment Bank',
    period: 'Sep 2021 - Feb 2023',
    description: [
      'Created batch and streaming pipelines using GCP (BigQuery, Vertex AI, AlloyDB).',
      'Migrated data to Snowflake and optimized data models.',
      'Implemented DLP measures and CI/CD pipelines using Terraform and Jenkins.',
      'Leveraged Document AI for PDF extraction and Vector AI for embedding generation.',
      'Built dashboards using Cloud Functions and Pub/Sub to monitor services.'
    ],
    techStack: ['GCP', 'BigQuery', 'Vertex AI', 'Snowflake', 'Terraform', 'Spark', 'Document AI']
  },
  {
    id: '3',
    role: 'Big Data Engineer',
    company: 'Global Market Intelligence Firm',
    period: 'Sep 2017 - Aug 2021',
    description: [
      'Orchestrated data ingestion pipelines using AWS Glue, EMR, and Step Functions.',
      'Developed PySpark jobs for data transformation in AWS Glue.',
      'Deployed Kubernetes pods for ETL workloads and managed Docker containers.',
      'Created monitoring services using CloudWatch, Grafana, and Elasticsearch.'
    ],
    techStack: ['AWS', 'PySpark', 'Glue', 'EMR', 'Kubernetes', 'Docker', 'Airflow']
  },
  {
    id: '4',
    role: 'Data Analyst',
    company: 'Enterprise Tech Solutions',
    period: 'Jan 2016 - Aug 2017',
    description: [
      'Analyzed large datasets for enterprise initiatives using SQL and Power BI/Tableau.',
      'Performed Exploratory Data Analysis (EDA) and A/B testing.',
      'Automated recurring reports using Python and R.',
      'Ensured GDPR/CCPA compliance during data handling.'
    ],
    techStack: ['SQL', 'Power BI', 'Tableau', 'Python', 'R', 'PostgreSQL']
  },
  {
    id: '5',
    role: 'SQL Developer',
    company: 'National Insurance Provider',
    period: 'Aug 2014 - Dec 2015',
    description: [
      'Designed ETL flows using SSIS and optimized SQL Server performance.',
      'Developed multidimensional cubes (SSAS) and enterprise reports (SSRS).',
      'Implemented data mart designs using Star and Snowflake schemas.'
    ],
    techStack: ['SQL Server', 'SSIS', 'SSRS', 'SSAS', 'T-SQL']
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Generative AI & LLMs',
    icon: 'Brain',
    skills: ['Gemini 1.5 Pro/Flash', 'AWS Bedrock', 'GPT-4', 'Claude', 'LangChain', 'Llama Index', 'Vector DBs (Pinecone, ChromaDB)']
  },
  {
    category: 'Cloud Platforms',
    icon: 'Cloud',
    skills: ['AWS (S3, Lambda, Glue, EMR)', 'GCP (BigQuery, Vertex AI, Dataflow)', 'Azure', 'Snowflake']
  },
  {
    category: 'Big Data & ETL',
    icon: 'Database',
    skills: ['Apache Spark', 'PySpark', 'Hadoop', 'Kafka', 'Airflow', 'Talend', 'Apache Iceberg/Hudi']
  },
  {
    category: 'Languages & DevOps',
    icon: 'Code',
    skills: ['Python', 'SQL', 'Shell', 'Terraform', 'Docker', 'Kubernetes', 'CI/CD (Jenkins, GitLab)']
  }
];

export const PROJECTS: Project[] = [
  {
    title: "RAG-Based Conversational AI",
    description: "Designed a Retrieval-Augmented Generation framework combining Amazon Kendra for semantic search with Bedrock-hosted LLMs. Delivered real-time contextual responses enriched with external knowledge for enterprise use cases.",
    tags: ["AWS Bedrock", "Amazon Kendra", "RAG", "LLMs", "Python"]
  },
  {
    title: "Document Intelligence Pipeline",
    description: "Built an automated pipeline using GCP Document AI to extract data from PDFs. Integrated Vector AI for embedding generation and AlloyDB for fast vector retrieval, enabling semantic search across unstructured documents.",
    tags: ["GCP Document AI", "Vertex AI", "AlloyDB", "Vector Search"]
  },
  {
    title: "Enterprise Data Lake Migration",
    description: "Orchestrated the migration of substantial data volumes from on-prem systems to AWS S3 and Redshift. Utilized AWS Glue and EMR for efficient data processing and Apache Iceberg for table formats.",
    tags: ["AWS Glue", "Redshift", "Apache Iceberg", "Migration"]
  },
  {
    title: "Real-Time Streaming Analytics",
    description: "Developed Spark applications to consume streaming data from Apache Kafka. Supported real-time decision making by processing operational data streams and visualizing metrics in QuickSight.",
    tags: ["Apache Spark", "Kafka", "AWS QuickSight", "Streaming"]
  }
];

export const EDUCATION = [
  {
    degree: 'Masters in Information Technology & Management',
    school: 'University of Technology, NY',
    year: 'Expected May 2025'
  },
  {
    degree: 'Bachelors in Electronics',
    school: 'State University of Engineering',
    year: 'May 2014'
  }
];