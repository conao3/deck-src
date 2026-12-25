import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import * as cdk from "aws-cdk-lib";
import { Template } from "aws-cdk-lib/assertions";
import { Stack } from "../lib/stack";

const synthesize = () => {
  const app = new cdk.App();
  const stack = new Stack(app, "test-stack", {
    environment: "test",
    project: "sample",
  });
  return Template.fromStack(stack);
};

test("defines the hello lambda with a prefixed name", () => {
  const template = synthesize();
  template.resourceCountIs("AWS::Lambda::Function", 1);
  template.hasResourceProperties("AWS::Lambda::Function", {
    FunctionName: "test-sample-hello-lambda",
    Handler: "handler.lambda_handler",
    Runtime: "python3.14",
  });
});

test("locates the lambda source from any working directory", () => {
  const original = process.cwd();
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "stack-test-"));
  try {
    process.chdir(directory);
    expect(synthesize).not.toThrow();
  } finally {
    process.chdir(original);
    fs.rmdirSync(directory);
  }
});
