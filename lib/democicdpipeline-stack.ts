import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import { CodePipeline,CodePipelineSource,ShellStep } from 'aws-cdk-lib/pipelines';
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class DemocicdpipelineStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const pipeline = new CodePipeline (this,'pipelineID',{
      synth : new ShellStep ('Synth',{
        input : CodePipelineSource.gitHub('garvitgarg139/CDK-CI_CD','main'),
        commands : 
        [
          'npm ci',
          'npm run build',
          'npm install -g aws-cdk@latest',
          'npx cdk synth'
        ]
      })
    })
  }
}
