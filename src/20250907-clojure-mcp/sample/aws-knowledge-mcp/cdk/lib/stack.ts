import * as path from "node:path";
import * as cdk from "aws-cdk-lib";
import * as lambda from "aws-cdk-lib/aws-lambda";
import { Construct } from "constructs";

export interface StackProps extends cdk.StackProps {
  environment: string;
  project: string;
}

export class Stack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: StackProps) {
    super(scope, id, props);

    const prefix = `${props.environment}-${props.project}`;

    new lambda.Function(this, "HelloLambda", {
      functionName: `${prefix}-hello-lambda`,
      runtime: lambda.Runtime.PYTHON_3_14,
      handler: "handler.lambda_handler",
      code: lambda.Code.fromAsset(path.join(__dirname, "../../lambda")),
    });
  }
}
