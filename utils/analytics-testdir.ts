/**
 * Analytics Test Directory Configuration
 *
 * Simple test directory resolver for dataLayer analytics tests.
 * Follows accessibility-testdir.ts pattern.
 */

export const getAnalyticsTestDirConfig = () => {
  console.log("Analytics Test Type: Analytics_DataLayer");

  return {
    features: ["./test/analytics/components/**/*.feature"],
    steps: ["./test/analytics/components/**/*.ts", "./config/fixture.ts"],
    featuresRoot: "./test/analytics/components/",
    testName: "Analytics_DataLayer",
  };
};

export const getAnalyticsWorkersCount = () => {
  return process.env.WORKERS ? parseInt(process.env.WORKERS) : 1;
};
