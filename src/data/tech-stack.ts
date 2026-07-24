import type { TechCategory } from "@/types";

export const techStack: TechCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    items: [
      { name: "Go", proficiency: 5, icon: "go" },
      { name: "TypeScript", proficiency: 4, icon: "typescript" },
      { name: "Node.js", proficiency: 4, icon: "nodejs" },
      { name: "Python", proficiency: 4, icon: "python" },
      { name: "JavaScript", proficiency: 4, icon: "javascript" },
      { name: "Ruby", proficiency: 4, icon: "ruby" },
    ],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    items: [
      { name: "Microservices", proficiency: 5, icon: "microservices" },
      { name: "REST API", proficiency: 5, icon: "rest" },
      { name: "gRPC", proficiency: 5, icon: "grpc" },
      { name: "Distributed Systems", proficiency: 4, icon: "distributed" },
      { name: "Automated Testing", proficiency: 4, icon: "testing" },
    ],
  },
  {
    id: "databases",
    title: "Database & Caching",
    items: [
      { name: "PostgreSQL", proficiency: 5, icon: "postgres" },
      { name: "MySQL", proficiency: 4, icon: "mysql" },
      { name: "MongoDB", proficiency: 4, icon: "mongodb" },
      { name: "Redis", proficiency: 4, icon: "redis" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    items: [
      { name: "Google Cloud", proficiency: 4, icon: "gcp" },
      { name: "Docker", proficiency: 5, icon: "docker" },
      { name: "Kubernetes", proficiency: 4, icon: "kubernetes" },
      { name: "CI/CD", proficiency: 4, icon: "cicd" },
      { name: "Nginx", proficiency: 4, icon: "nginx" },
      { name: "AWS", proficiency: 4, icon: "aws" },
      { name: "VPS", proficiency: 4, icon: "vps" },
      { name: "Git", proficiency: 5, icon: "git" },
    ],
  },
  {
    id: "messaging",
    title: "Message Queues",
    items: [
      { name: "Google Pub/Sub", proficiency: 4, icon: "pubsub" },
      { name: "RabbitMQ", proficiency: 4, icon: "rabbitmq" },
      { name: "SQS", proficiency: 4, icon: "sqs" },
      { name: "Kafka", proficiency: 3, icon: "kafka" },
    ],
  },
  {
    id: "observability",
    title: "Observability",
    items: [
      { name: "Datadog", proficiency: 5, icon: "datadog" },
      { name: "Grafana", proficiency: 4, icon: "grafana" },
      { name: "Prometheus", proficiency: 4, icon: "prometheus" },
      { name: "Monitoring & Logging", proficiency: 4, icon: "monitoring" },
    ],
  },
  {
    id: "testing",
    title: "Testing",
    items: [
      { name: "Unit Test", proficiency: 5, icon: "unit-test" },
      { name: "Pytest / BDD", proficiency: 4, icon: "pytest" },
      { name: "Selenium", proficiency: 3, icon: "selenium" },
    ],
  },
];
