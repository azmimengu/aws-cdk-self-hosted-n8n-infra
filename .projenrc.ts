import { awscdk, javascript } from 'projen';

const project = new awscdk.AwsCdkTypeScriptApp({
  cdkVersion: '2.205.0',
  defaultReleaseBranch: 'main',
  name: 'aws-cdk-self-hosted-n8n-infra',
  projenrcTs: true,

  // Dependencies
  deps: ['aws-cdk-lib@2.205.0', 'constructs@^10.0.0', 'source-map-support'],

  devDeps: ['@types/node@22.7.9', 'aws-cdk@2.1021.0', 'ts-node@^10.9.2'],

  // Project metadata
  description:
    'Self-hosted N8N workflow automation platform deployment using AWS CDK in Queue Mode',
  authorName: 'Ayhan Sipahi',
  authorEmail: 'ayhan@sipahi.com',
  license: 'MIT',
  licensed: true,

  // GitHub settings
  github: true,
  githubOptions: {
    mergify: false,
    pullRequestLint: false,
  },

  // TypeScript configuration
  tsconfigDev: {
    compilerOptions: {
      module: 'commonjs',
      lib: ['ES2022'],
      target: 'ES2022',
    },
  },

  // Jest configuration
  jestOptions: {
    jestConfig: {
      moduleFileExtensions: ['js', 'json', 'jsx', 'ts', 'tsx', 'node'],
      testMatch: ['**/*.test.ts'],
      preset: 'ts-jest',
      testEnvironment: 'node',
      collectCoverage: false,
    },
  },

  // CDK configuration
  appEntrypoint: 'main.ts',
  cdkVersionPinning: true,
  requireApproval: awscdk.ApprovalLevel.NEVER,
  cdkDependencies: undefined,

  // Context from original cdk.json
  context: {
    '@aws-cdk/aws-lambda:recognizeLayerVersion': true,
    '@aws-cdk/core:checkSecretUsage': true,
    '@aws-cdk/core:target-partitions': ['aws', 'aws-cn'],
    '@aws-cdk-containers/ecs-service-extensions:enableDefaultLogDriver': true,
    '@aws-cdk/aws-ec2:uniqueImdsv2TemplateName': true,
    '@aws-cdk/aws-ecs:arnFormatIncludesClusterName': true,
    '@aws-cdk/aws-iam:minimizePolicies': true,
    '@aws-cdk/core:validateSnapshotRemovalPolicy': true,
    '@aws-cdk/aws-codepipeline:crossAccountKeyAliasStackSafeResourceName': true,
    '@aws-cdk/aws-s3:createDefaultLoggingPolicy': true,
    '@aws-cdk/aws-sns-subscriptions:restrictSqsDescryption': true,
    '@aws-cdk/aws-apigateway:disableCloudWatchRole': true,
    '@aws-cdk/core:enablePartitionLiterals': true,
    '@aws-cdk/aws-events:eventsTargetQueueSameAccount': true,
    '@aws-cdk/aws-ecs:disableExplicitDeploymentControllerForCircuitBreaker': true,
    '@aws-cdk/aws-iam:importedRoleStackSafeDefaultPolicyName': true,
    '@aws-cdk/aws-s3:serverAccessLogsUseBucketPolicy': true,
    '@aws-cdk/aws-route53-patters:useCertificate': true,
    '@aws-cdk/customresources:installLatestAwsSdkDefault': false,
    '@aws-cdk/aws-rds:databaseProxyUniqueResourceName': true,
    '@aws-cdk/aws-codedeploy:removeAlarmsFromDeploymentGroup': true,
    '@aws-cdk/aws-apigateway:authorizerChangeDeploymentLogicalId': true,
    '@aws-cdk/aws-ec2:launchTemplateDefaultUserData': true,
    '@aws-cdk/aws-secretsmanager:useAttachedSecretResourcePolicyForSecretTargetAttachments': true,
    '@aws-cdk/aws-redshift:columnId': true,
    '@aws-cdk/aws-stepfunctions-tasks:enableEmrServicePolicyV2': true,
    '@aws-cdk/aws-ec2:restrictDefaultSecurityGroup': true,
    '@aws-cdk/aws-apigateway:requestValidatorUniqueId': true,
    '@aws-cdk/aws-kms:aliasNameRef': true,
    '@aws-cdk/aws-kms:applyImportedAliasPermissionsToPrincipal': true,
    '@aws-cdk/aws-autoscaling:generateLaunchTemplateInsteadOfLaunchConfig': true,
    '@aws-cdk/core:includePrefixInUniqueNameGeneration': true,
    '@aws-cdk/aws-efs:denyAnonymousAccess': true,
    '@aws-cdk/aws-opensearchservice:enableOpensearchMultiAzWithStandby': true,
    '@aws-cdk/aws-lambda-nodejs:useLatestRuntimeVersion': true,
    '@aws-cdk/aws-efs:mountTargetOrderInsensitiveLogicalId': true,
    '@aws-cdk/aws-rds:auroraClusterChangeScopeOfInstanceParameterGroupWithEachParameters': true,
    '@aws-cdk/aws-appsync:useArnForSourceApiAssociationIdentifier': true,
    '@aws-cdk/aws-rds:preventRenderingDeprecatedCredentials': true,
    '@aws-cdk/aws-codepipeline-actions:useNewDefaultBranchForCodeCommitSource': true,
    '@aws-cdk/aws-cloudwatch-actions:changeLambdaPermissionLogicalIdForLambdaAction': true,
    '@aws-cdk/aws-codepipeline:crossAccountKeysDefaultValueToFalse': true,
    '@aws-cdk/aws-codepipeline:defaultPipelineTypeToV2': true,
    '@aws-cdk/aws-kms:reduceCrossAccountRegionPolicyScope': true,
    '@aws-cdk/aws-eks:nodegroupNameAttribute': true,
    '@aws-cdk/aws-ec2:ebsDefaultGp3Volume': true,
    '@aws-cdk/aws-ecs:removeDefaultDeploymentAlarm': true,
    '@aws-cdk/custom-resources:logApiResponseDataPropertyTrueDefault': false,
    '@aws-cdk/aws-s3:keepNotificationInImportedBucket': false,
    '@aws-cdk/core:explicitStackTags': true,
    '@aws-cdk/aws-ecs:enableImdsBlockingDeprecatedFeature': false,
    '@aws-cdk/aws-ecs:disableEcsImdsBlocking': true,
    '@aws-cdk/aws-ecs:reduceEc2FargateCloudWatchPermissions': true,
    '@aws-cdk/aws-dynamodb:resourcePolicyPerReplica': true,
    '@aws-cdk/aws-ec2:ec2SumTImeoutEnabled': true,
    '@aws-cdk/aws-appsync:appSyncGraphQLAPIScopeLambdaPermission': true,
    '@aws-cdk/aws-rds:setCorrectValueForDatabaseInstanceReadReplicaInstanceResourceId': true,
    '@aws-cdk/core:cfnIncludeRejectComplexResourceUpdateCreatePolicyIntrinsics': true,
    '@aws-cdk/aws-lambda-nodejs:sdkV3ExcludeSmithyPackages': true,
    '@aws-cdk/aws-stepfunctions-tasks:fixRunEcsTaskPolicy': true,
    '@aws-cdk/aws-ec2:bastionHostUseAmazonLinux2023ByDefault': true,
    '@aws-cdk/aws-route53-targets:userPoolDomainNameMethodWithoutCustomResource': true,
    '@aws-cdk/aws-elasticloadbalancingV2:albDualstackWithoutPublicIpv4SecurityGroupRulesDefault': true,
    '@aws-cdk/aws-iam:oidcRejectUnauthorizedConnections': true,
    '@aws-cdk/core:enableAdditionalMetadataCollection': true,
    '@aws-cdk/aws-lambda:createNewPoliciesWithAddToRolePolicy': false,
    '@aws-cdk/aws-s3:setUniqueReplicationRoleName': true,
    '@aws-cdk/aws-events:requireEventBusPolicySid': true,
    '@aws-cdk/core:aspectPrioritiesMutating': true,
    '@aws-cdk/aws-dynamodb:retainTableReplica': true,
    '@aws-cdk/aws-stepfunctions:useDistributedMapResultWriterV2': true,
    '@aws-cdk/s3-notifications:addS3TrustKeyPolicyForSnsSubscriptions': true,
    '@aws-cdk/aws-ec2:requirePrivateSubnetsForEgressOnlyInternetGateway': true,
    '@aws-cdk/aws-s3:publicAccessBlockedByDefault': true,
    '@aws-cdk/aws-lambda:useCdkManagedLogGroup': true,
  },

  // Ignore patterns
  gitignore: [
    '*.js',
    '*.d.ts',
    'node_modules/',
    'cdk.out/',
    '.cdk.staging/',
    '.parcel-cache/',
    'dist/',
    '.DS_Store',
    '*.swp',
    '.env',
    '.env.local',
    'cdk.context.json',
  ],

  // NPM ignore patterns
  npmignore: ['/.projen/', '/test/', '/cdk.out/', '/.cdk.staging/', '.env', '*.ts', '!*.d.ts'],

  // Build and package settings
  package: true,
  packageManager: javascript.NodePackageManager.NPM,
  prettier: true,
  prettierOptions: {
    settings: {
      semi: true,
      singleQuote: true,
      trailingComma: javascript.TrailingComma.ALL,
      printWidth: 100,
      tabWidth: 2,
    },
  },

  // Disable default release workflow
  release: false,
  buildWorkflow: false,

  // Projen settings
  projenCommand: 'npx projen',

  // README
  readme: {
    filename: 'README.md',
    contents:
      '# AWS CDK N8N Self-Hosted Infrastructure\n\nSee the main [README.md](README.md) for documentation.',
  },

  // Disable automatic sample code generation
  sampleCode: false,
});

// Add custom scripts for multiple CDK apps
project.addScripts({
  'deploy:ecr:dev':
    'APP_ENV=dev cdk deploy --app "npx ts-node --prefer-ts-exts src/bin/ecr/n8n-ecr.ts" --all',
  'deploy:ecr:prod':
    'APP_ENV=prod cdk deploy --app "npx ts-node --prefer-ts-exts src/bin/ecr/n8n-ecr.ts" --all',
  'deploy:rds:dev':
    'APP_ENV=dev cdk deploy --app "npx ts-node --prefer-ts-exts src/bin/rds/n8n-rds.ts" --all',
  'deploy:rds:prod':
    'APP_ENV=prod cdk deploy --app "npx ts-node --prefer-ts-exts src/bin/rds/n8n-rds.ts" --all',
  'deploy:redis:dev':
    'APP_ENV=dev cdk deploy --app "npx ts-node --prefer-ts-exts src/bin/elasticache/n8n-redis.ts" --all',
  'deploy:redis:prod':
    'APP_ENV=prod cdk deploy --app "npx ts-node --prefer-ts-exts src/bin/elasticache/n8n-redis.ts" --all',
  'deploy:ecs:dev':
    'APP_ENV=dev IMAGE_TAG=${IMAGE_TAG} cdk deploy --app "npx ts-node --prefer-ts-exts src/bin/ecs/n8n-ecs.ts" --all',
  'deploy:ecs:prod':
    'APP_ENV=prod IMAGE_TAG=${IMAGE_TAG} cdk deploy --app "npx ts-node --prefer-ts-exts src/bin/ecs/n8n-ecs.ts" --all',
  'synth:ecr:dev':
    'APP_ENV=dev cdk synth --app "npx ts-node --prefer-ts-exts src/bin/ecr/n8n-ecr.ts"',
  'synth:ecr:prod':
    'APP_ENV=prod cdk synth --app "npx ts-node --prefer-ts-exts src/bin/ecr/n8n-ecr.ts"',
  'synth:rds:dev':
    'APP_ENV=dev cdk synth --app "npx ts-node --prefer-ts-exts src/bin/rds/n8n-rds.ts"',
  'synth:rds:prod':
    'APP_ENV=prod cdk synth --app "npx ts-node --prefer-ts-exts src/bin/rds/n8n-rds.ts"',
  'synth:redis:dev':
    'APP_ENV=dev cdk synth --app "npx ts-node --prefer-ts-exts src/bin/elasticache/n8n-redis.ts"',
  'synth:redis:prod':
    'APP_ENV=prod cdk synth --app "npx ts-node --prefer-ts-exts src/bin/elasticache/n8n-redis.ts"',
  'synth:ecs:dev':
    'APP_ENV=dev IMAGE_TAG=${IMAGE_TAG} cdk synth --app "npx ts-node --prefer-ts-exts src/bin/ecs/n8n-ecs.ts"',
  'synth:ecs:prod':
    'APP_ENV=prod IMAGE_TAG=${IMAGE_TAG} cdk synth --app "npx ts-node --prefer-ts-exts src/bin/ecs/n8n-ecs.ts"',
  'destroy:ecr:dev':
    'APP_ENV=dev cdk destroy --app "npx ts-node --prefer-ts-exts src/bin/ecr/n8n-ecr.ts" --all',
  'destroy:ecr:prod':
    'APP_ENV=prod cdk destroy --app "npx ts-node --prefer-ts-exts src/bin/ecr/n8n-ecr.ts" --all',
  'destroy:rds:dev':
    'APP_ENV=dev cdk destroy --app "npx ts-node --prefer-ts-exts src/bin/rds/n8n-rds.ts" --all',
  'destroy:rds:prod':
    'APP_ENV=prod cdk destroy --app "npx ts-node --prefer-ts-exts src/bin/rds/n8n-rds.ts" --all',
  'destroy:redis:dev':
    'APP_ENV=dev cdk destroy --app "npx ts-node --prefer-ts-exts src/bin/elasticache/n8n-redis.ts" --all',
  'destroy:redis:prod':
    'APP_ENV=prod cdk destroy --app "npx ts-node --prefer-ts-exts src/bin/elasticache/n8n-redis.ts" --all',
  'destroy:ecs:dev':
    'APP_ENV=dev cdk destroy --app "npx ts-node --prefer-ts-exts src/bin/ecs/n8n-ecs.ts" --all',
  'destroy:ecs:prod':
    'APP_ENV=prod cdk destroy --app "npx ts-node --prefer-ts-exts src/bin/ecs/n8n-ecs.ts" --all',
});

// Keep cdk.context.json for environment-specific configurations
project.annotateGenerated('/cdk.context.json');

// Override post-compile to skip synth since we have multiple apps
const postCompileTask = project.tasks.tryFind('post-compile');
if (postCompileTask) {
  postCompileTask.reset();
}

project.synth();
