import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as lambda from 'aws-cdk-lib/aws-lambda'
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class DemocicdpipelineStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const cicdlambda = new lambda.Function(this,'lambdalogical',{
        runtime: lambda.Runtime.NODEJS_26_X,
        handler: 'index.handler',
        code: lambda.Code.fromInline('exports.handler = _ => "Hello, CDk";')
    })
  }
}
