const services = [
  {
    name: "AWS SageMaker",
    provider: "AWS",
    tags: ["ai", "ml", "analytics"],
    level: "advanced",
    price: "high",
    desc: "Machine learning platform",
    pricingUrl: "https://aws.amazon.com/sagemaker/pricing/",
    docsUrl: "https://docs.aws.amazon.com/sagemaker/"
  },
  {
    name: "AWS EC2",
    provider: "AWS",
    tags: ["compute", "backend", "devops"],
    level: "intermediate",
    price: "medium",
    desc: "Virtual servers",
    pricingUrl: "https://aws.amazon.com/ec2/pricing/",
    docsUrl: "https://docs.aws.amazon.com/ec2/"
  },
  {
    name: "Firebase",
    provider: "Google",
    tags: ["database", "authentication", "mobile"],
    level: "beginner",
    price: "free",
    desc: "Realtime DB and auth",
    pricingUrl: "https://firebase.google.com/pricing",
    docsUrl: "https://firebase.google.com/docs"
  },
  {
    name: "Vercel",
    provider: "Vercel",
    tags: ["frontend", "hosting"],
    level: "beginner",
    price: "free",
    desc: "Frontend hosting",
    pricingUrl: "https://vercel.com/pricing",
    docsUrl: "https://vercel.com/docs"
  },
  {
    name: "AWS Lambda",
    provider: "AWS",
    tags: ["serverless", "backend"],
    level: "intermediate",
    price: "low",
    desc: "Run code without servers",
    pricingUrl: "https://aws.amazon.com/lambda/pricing/",
    docsUrl: "https://docs.aws.amazon.com/lambda/"
  },
  {
    name: "AWS Bedrock",
    provider: "AWS",
    tags: ["ai", "ml"],
    level: "intermediate",
    price: "high",
    desc: "Foundation models platform",
    pricingUrl: "https://aws.amazon.com/bedrock/pricing/",
    docsUrl: "https://docs.aws.amazon.com/bedrock/"
  },
  {
    name: "MongoDB Atlas",
    provider: "MongoDB",
    tags: ["database"],
    level: "beginner",
    price: "free",
    desc: "Cloud database",
    pricingUrl: "https://www.mongodb.com/pricing",
    docsUrl: "https://www.mongodb.com/docs/"
  },
  {
    name: "Docker",
    provider: "Docker",
    tags: ["devops"],
    level: "intermediate",
    price: "free",
    desc: "Container platform",
    pricingUrl: "https://www.docker.com/pricing/",
    docsUrl: "https://docs.docker.com/"
  }
];

export default services;