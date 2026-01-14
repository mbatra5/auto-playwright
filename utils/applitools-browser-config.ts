/**
 * Applitools Browser Configuration
 * 
 * Defines browser and device configurations for Applitools Visual Grid.
 * Returns appropriate browser configs based on execution type.
 */

const desktop: any = [
    { width: 2560, height: 1480, name: "chrome" },
    { width: 1920, height: 1080, name: "edgechromium" },
    { width: 1560, height: 1200, name: "safari" },
    { width: 1366, height: 768, name: "firefox" },
    {
      iosDeviceInfo: {
        deviceName: "iPad Pro (12.9-inch) (3rd generation)",
        screenOrientation: "portrait",
        iosVersion: "latest",
      },
    },
  ],
  devices: any = [
    {
      iosDeviceInfo: {
        deviceName: "iPhone 15 Pro Max",
        screenOrientation: "portrait",
        iosVersion: "latest",
      },
    },
    {
      iosDeviceInfo: {
        deviceName: "iPad Air (4th generation)",
        screenOrientation: "portrait",
        iosVersion: "latest",
      },
    },
    {
      chromeEmulationInfo: {
        deviceName: "Pixel 5",
        screenOrientation: "portrait",
      },
    },
  ],
  all: any = [
    { width: 2560, height: 1480, name: "chrome" },
    { width: 1920, height: 1080, name: "edgechromium" },
    { width: 1560, height: 1200, name: "safari" },
    { width: 1366, height: 768, name: "firefox" },
    {
      iosDeviceInfo: {
        deviceName: "iPad Pro (12.9-inch) (3rd generation)",
        screenOrientation: "portrait",
        iosVersion: "latest",
      },
    },
    {
      iosDeviceInfo: {
        deviceName: "iPhone 15 Pro Max",
        screenOrientation: "portrait",
        iosVersion: "latest",
      },
    },
    {
      iosDeviceInfo: {
        deviceName: "iPad (10th generation)",
        screenOrientation: "portrait",
        iosVersion: "latest-1",
      },
    },
    {
      chromeEmulationInfo: {
        deviceName: "Pixel 5",
        screenOrientation: "portrait",
      },
    },
  ],
  chrome: any = [{ width: 2560, height: 2100, name: "chrome" }],
  firefox: any = [{ width: 2560, height: 1480, name: "firefox" }],
  iphone: any = [
    {
      iosDeviceInfo: {
        deviceName: "iPhone 12 Pro",
        screenOrientation: "portrait",
        iosVersion: "latest",
      },
    },
  ],
  ipad: any = [
    {
      iosDeviceInfo: {
        deviceName: "iPad (7th generation)",
        screenOrientation: "portrait",
        iosVersion: "latest",
      },
    },
  ],
  pixel: any = [
    {
      chromeEmulationInfo: {
        deviceName: "Pixel 2",
        screenOrientation: "portrait",
      },
    },
  ];

/**
 * Browser Configuration Manager
 * 
 * Provides methods to retrieve browser configurations for Applitools
 * based on execution type (desktop, device, chrome, etc.)
 */
class ReturnBrowsers {
  getDesktopBrowsers() {
    return desktop;
  }

  getDeviceBrowsers() {
    return devices;
  }

  getAllBrowsers() {
    return all;
  }

  getChrome() {
    return chrome;
  }

  getFirefox() {
    return firefox;
  }

  getIphone() {
    return iphone;
  }

  getPixel() {
    return pixel;
  }

  getIpad() {
    return ipad;
  }

  /**
   * Get browser configuration based on execution type
   * @param executionType - Type of execution (desktop, device, chrome, firefox, iphone, ipad, pixel, all)
   * @returns Browser configuration array for Applitools
   */
  getBrowsersByType(executionType: string) {
    if (executionType === "desktop") {
      return this.getDesktopBrowsers();
    } else if (executionType === "device") {
      return this.getDeviceBrowsers();
    } else if (executionType === "all") {
      return this.getAllBrowsers();
    } else if (executionType === "chrome") {
      return this.getChrome();
    } else if (executionType === "firefox") {
      return this.getFirefox();
    } else if (executionType === "iphone") {
      return this.getIphone();
    } else if (executionType === "ipad") {
      return this.getIpad();
    } else if (executionType === "pixel") {
      return this.getPixel();
    }
  }
}

export default ReturnBrowsers;

