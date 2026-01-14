/**
 * Environment Utility
 * 
 * Manages environment configuration and base URL resolution.
 * Supports both environment-based URLs and direct URL input for feature branches.
 */

/**
 * Get environment variable value
 * @param key - Environment variable key
 * @returns Environment variable value
 * @throws Error if variable is not found
 */
export const env = (key: string): string => {
  const value = process.env[key];
  if (!value) {
    throw Error(`No environment variable found for ${key}`);
  }
  return value;
};

/**
 * Get base URL for testing
 * 
 * Supports two modes:
 * 1. Direct URL: If ENV starts with http:// or https://, use it directly
 * 2. Environment lookup: Use ENV value to lookup URL from environment variables
 * 
 * @returns Base URL for the current environment
 * @throws Error if ENV is not set or URL not found
 */
export const getBaseUrl = (): string => {
  const envRaw = process.env.ENV?.trim();

  if (!envRaw) {
    throw Error("No ENV environment variable found.");
  }

  // NEW: Check if ENV is a URL (before any transformation)
  if (envRaw.startsWith('http://') || envRaw.startsWith('https://')) {
    console.log('🌿 Using feature branch URL:', envRaw);
    // Remove trailing slash if present
    return envRaw.endsWith('/') ? envRaw.slice(0, -1) : envRaw;
  }

  // ORIGINAL: Environment-based URL lookup
  const environment = process.env.ENV?.toUpperCase().trim();

  if (!environment) {
    throw Error("No ENV environment variable found.");
  }

  const key = `${environment.trim()}BASEURL`;
  const baseUrl = process.env[key];

  if (!baseUrl) {
    throw Error(`No BASEURL found for environment: ${environment}`);
  }

  console.log(`🌍 Using ${environment} environment:`, baseUrl);
  return baseUrl;
};
