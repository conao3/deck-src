import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
export interface StackProps extends cdk.StackProps {
    environment: string;
    project: string;
}
export declare class Stack extends cdk.Stack {
    constructor(scope: Construct, id: string, props: StackProps);
}
