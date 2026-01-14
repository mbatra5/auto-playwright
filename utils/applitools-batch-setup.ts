import { BatchInfo } from "@applitools/eyes-playwright";
import { v4 as uuidv4 } from "uuid";

/**
 * Applitools Batch Setup Utility
 * 
 * Configures Applitools batch information for grouping visual tests.
 * Batch names are prefixed with environment for easy identification.
 */

class BatchSetup {
  /**
   * Create and configure Applitools batch information
   * @returns Configured BatchInfo object
   */
  static setBatchInfo(): BatchInfo {
    const batchName = process.env.BATCH_NAME || "DefaultBatch";
    
    // Get environment prefix
    const envPrefix = this.getEnvironmentPrefix();
    
    // Add environment prefix to batch name
    const fullBatchName = `${envPrefix}_${batchName}`;

    console.log("📦 Applitools Batch Name:", fullBatchName);

    const batchId = this.getV4();
    const batchInfo = new BatchInfo(fullBatchName);
    
    if (batchId) {
      batchInfo.setId(batchId);
    }

    return batchInfo;
  }

  /**
   * Get environment prefix for batch naming
   * @returns Environment prefix (DEV, STAGING, PROD, FEATURE, LOCAL)
   */
  private static getEnvironmentPrefix(): string {
    const envRaw = process.env.ENV?.trim();
    
    if (!envRaw) {
      return "LOCAL";
    }

    // Check if ENV is a URL (feature branch)
    if (envRaw.startsWith('http://') || envRaw.startsWith('https://')) {
      return "FEATURE";
    }

    // Return environment name uppercase (DEV, STAGING, PROD, etc.)
    return envRaw.toUpperCase();
  }

  /**
   * Generate unique batch ID using UUID v4
   * @returns UUID string
   */
  private static getV4() {
    return uuidv4();
  }
}

export default BatchSetup;

