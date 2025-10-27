#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';

/**
 * AWS CDK N8N Self-Hosted Infrastructure
 *
 * This project has multiple CDK apps for different infrastructure components.
 * Use the provided npm scripts to deploy specific stacks:
 *
 * ECR Repositories:
 *   - npm run deploy:ecr:dev
 *   - npm run deploy:ecr:prod
 *
 * RDS Database:
 *   - npm run deploy:rds:dev
 *   - npm run deploy:rds:prod
 *
 * ElastiCache Redis:
 *   - npm run deploy:redis:dev
 *   - npm run deploy:redis:prod
 *
 * ECS Services:
 *   - npm run deploy:ecs:dev (requires IMAGE_TAG env var)
 *   - npm run deploy:ecs:prod (requires IMAGE_TAG env var)
 *
 * For manual deployment, use the bin files directly:
 *   - npx ts-node --prefer-ts-exts src/bin/ecr/n8n-ecr.ts
 *   - npx ts-node --prefer-ts-exts src/bin/rds/n8n-rds.ts
 *   - npx ts-node --prefer-ts-exts src/bin/elasticache/n8n-redis.ts
 *   - npx ts-node --prefer-ts-exts src/bin/ecs/n8n-ecs.ts
 */

const app = new cdk.App();

// This is a placeholder app. The actual stacks are defined in separate entry points.
// See the bin/ directory for the actual CDK app definitions.

console.log('👋 Welcome to AWS CDK N8N Self-Hosted Infrastructure!');
console.log('');
console.log('This project uses multiple CDK apps. Please use the appropriate entry point:');
console.log('  - src/bin/ecr/n8n-ecr.ts     - ECR repositories');
console.log('  - src/bin/rds/n8n-rds.ts     - RDS database');
console.log('  - src/bin/elasticache/n8n-redis.ts - ElastiCache Redis/Valkey');
console.log('  - src/bin/ecs/n8n-ecs.ts     - ECS Fargate services');
console.log('');
console.log('Or use the npm scripts defined in package.json:');
console.log('  - npm run deploy:ecr:dev');
console.log('  - npm run deploy:rds:dev');
console.log('  - npm run deploy:redis:dev');
console.log('  - npm run deploy:ecs:dev');
console.log('');

app.synth();
