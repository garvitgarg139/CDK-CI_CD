import * as cdk from 'aws-cdk-lib'
import { Construct} from 'constructs'
import {DemocicdpipelineStack} from './lambda-stack'

export class PipelineAppStage extends cdk.Stage {
    constructor (scope : Construct , id: string , props?: cdk.StageProps){
        super(scope,id,props);

        const demolambdastack= new DemocicdpipelineStack(this,'LambdaStack')
    }
}