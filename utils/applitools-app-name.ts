/**
 * Applitools App Name Utility
 * 
 * Generates dynamic app names for Applitools visual testing batches
 * based on execution type and environment.
 */

class AppName {
  /**
   * Set Applitools app name based on test configuration
   * @param testName - Name of the test suite
   * @param executionType - Type of execution (desktop, device, chrome, etc.)
   * @returns Formatted app name for Applitools
   */
  static setInfo(testName: string, executionType: string) {
    // Determine if this is a desktop or device test
    const isDeviceTest = ['device', 'iphone', 'ipad', 'pixel'].includes(executionType.toLowerCase());
    
    // Get environment prefix
    const envPrefix = this.getEnvironmentPrefix();
    
    // Build app name: ENV_TestType_Platform
    const platform = isDeviceTest ? "Device" : "Desktop";
    const appName = `${envPrefix}_${testName}_${platform}`;
    
    console.log(`📸 Applitools App Name: ${appName} (executionType: ${executionType})`);
    return appName;
  }

  /**
   * Get environment prefix for app naming
   * @returns Environment prefix (DEV, STAGING, PROD, FEATURE, LOCAL)
   */
  static getEnvironmentPrefix(): string {
    const envRaw = process.env.ENV?.trim();
    
    if (!envRaw) {
      return "LOCAL";
    }

    // Check if ENV is a URL (feature branch)
    if (envRaw.startsWith('http://') || envRaw.startsWith('https://')) {
      return "FEATURE";
    }

    // Return environment name uppercase
    return envRaw.toUpperCase();
  }
}

export default AppName;

