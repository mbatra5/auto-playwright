# 🎭 Playwright Automation Framework

> **A professional, scalable test automation boilerplate built on Playwright + BDD, combining behavior-driven development with TypeScript—designed for quality teams who demand excellence.**

---

## 🌟 Why This Framework?

In today's fast-paced development environment, quality can't be an afterthought. This framework empowers your team with a **battle-tested architecture** that makes test automation both **intuitive and powerful**.

### ✨ Key Highlights

- **🗣️ Behavior-Driven Development** - Write tests in plain English using Gherkin syntax, making them accessible to everyone from developers to product managers
- **♿ Built-in Accessibility Testing** - Ensure WCAG 2.0/2.1/2.2 compliance (AA/AAA) with integrated axe-core scanning
- **📈 Analytics Testing** - Validate dataLayer events (GTM/Google Analytics) to ensure tracking works as expected
- **🎯 Four Testing Modes** - Seamlessly switch between application E2E, component isolation, accessibility, and analytics testing
- **🌍 Multi-Environment Support** - Run tests across Development, Staging, and Production environments with a single command
- **🚀 Parallel Execution** - Maximize efficiency with configurable worker pools and desktop/device parallel runs
- **📊 Rich Reporting** - Beautiful Allure reports with historical trends, plus Playwright's native HTML reports
- **🎨 Page Object Model** - Maintainable, scalable test architecture following industry best practices
- **🔄 Cross-Browser Testing** - Automated testing across Chrome, Firefox, Safari, and mobile viewports
- **👁️ Optional Visual Testing** - Integrated Applitools Eyes for visual regression testing (optional)
- **🧠 Smart Test Directory Utilities** - Dynamic test path switching based on execution type

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│              BDD Feature Files (Gherkin)                     │
│         (Human-Readable Scenarios)                          │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│           Step Definitions (Common + Specific)              │
│      (Glue Code Connecting Features to Logic)              │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                  Page Objects                                │
│         (Encapsulated UI Element Selectors)                 │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│         Smart TestDir Utilities (Dynamic Routing)           │
│    (Desktop/Device/Tag-based Test Path Selection)          │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                 Playwright Engine                            │
│         (Cross-Browser Automation Power)                     │
└─────────────────────────────────────────────────────────────┘
```

### High-Level Framework Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        Playwright Testing Framework                         │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │   Visual     │  │  Functional  │  │Accessibility │  │  Analytics   │    │
│  │   Testing    │  │   Testing    │  │   Testing    │  │   Testing    │    │
│  │              │  │              │  │              │  │              │    │
│  │ Applitools   │  │  Playwright  │  │   axe-core   │  │  DataLayer   │    │
│  │    Eyes      │  │     BDD      │  │   WCAG 2.2   │  │    Events    │    │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘    │
│         │                 │                 │                 │            │
│         └─────────────────┼─────────────────┼─────────────────┘            │
│                           │                 │                              │
│                           ▼                 ▼                              │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                      Playwright Test Runner                          │   │
│  │                                                                      │   │
│  │   ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                 │   │
│  │   │   Chrome    │  │   Firefox   │  │   Safari    │                 │   │
│  │   └─────────────┘  └─────────────┘  └─────────────┘                 │   │
│  │   ┌─────────────┐  ┌─────────────┐                                  │   │
│  │   │    iPad     │  │   iPhone    │                                  │   │
│  │   └─────────────┘  └─────────────┘                                  │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                    │                                       │
│                                    ▼                                       │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                         Allure Reporter                              │   │
│  │           📊 Dashboards  │  📸 Screenshots  │  📈 Trends            │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Analytics Testing Flow

```
┌────────────────────────────────────────────────────────────────────────────┐
│                        Analytics Test Execution Flow                        │
└────────────────────────────────────────────────────────────────────────────┘

  ┌─────────────┐     ┌─────────────────────────────────────────────────────┐
  │   Feature   │     │  @analytics @button @ctaClick @critical             │
  │    File     │────▶│  Scenario: Verify content_cta_click event           │
  │  (.feature) │     │    Given I am on the "button" analytics page        │
  └─────────────┘     │    Then the dataLayer should contain expected...    │
                      └─────────────────────────────────────────────────────┘
                                              │
                                              ▼
  ┌─────────────┐     ┌─────────────────────────────────────────────────────┐
  │  Test Data  │     │  analytics-common-step.ts                           │
  │   (JSON)    │────▶│  ┌───────────────────────────────────────────────┐ │
  │             │     │  │ Given: Load JSON → Navigate to URL            │ │
  │ • URLs      │     │  │ Then:  Get dataLayer → Find event → Assert   │ │
  │ • Expected  │     │  └───────────────────────────────────────────────┘ │
  │   Events    │     └─────────────────────────────────────────────────────┘
  └─────────────┘                             │
                                              ▼
                      ┌─────────────────────────────────────────────────────┐
                      │              Playwright Browser                      │
                      │  ┌───────────────────────────────────────────────┐  │
                      │  │  page.goto(testURL)                           │  │
                      │  │           │                                   │  │
                      │  │           ▼                                   │  │
                      │  │  page.evaluate(() => window.dataLayer)       │  │
                      │  └───────────────────────────────────────────────┘  │
                      └─────────────────────────────────────────────────────┘
                                              │
                                              ▼
                      ┌─────────────────────────────────────────────────────┐
                      │                   Assertion                          │
                      │  ┌───────────────────────────────────────────────┐  │
                      │  │  expect(actualEvent).toMatchObject(expected)  │  │
                      │  │                                               │  │
                      │  │  ✅ Pass: Event matches expected payload      │  │
                      │  │  ❌ Fail: Shows Expected vs Received diff     │  │
                      │  └───────────────────────────────────────────────┘  │
                      └─────────────────────────────────────────────────────┘
                                              │
                                              ▼
                      ┌─────────────────────────────────────────────────────┐
                      │                  Allure Report                       │
                      │         📊 Results  │  🔍 Diffs  │  📋 Steps        │
                      └─────────────────────────────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.20.7+ and npm
- Modern terminal (macOS/Linux/Windows WSL)

### Installation

**1. Clone the repository**
```bash
git clone <repository-url>
cd playwright-automation-framework
```

**2. Install dependencies**
```bash
npm install
```

**3. Install Playwright browsers**
```bash
npx playwright install
```

**4. Configure environment**

Edit `config/env_config/env.env` with your application URLs:
```bash
DEVBASEURL=https://dev.example.com
STAGINGBASEURL=https://staging.example.com
PRODBASEURL=https://prod.example.com

# Optional: Applitools configuration
APPLITOOLS_API_KEY=your_api_key_here
APPLITOOLS_SERVER_URL=https://eyes.applitools.com
```

✅ **You're all set!** Time to run your first test.

---

## 🎮 Running Tests

### Quick Start Examples

#### Application E2E Tests
```bash
# Smoke tests on desktop
ENV=DEV APPLITOOLS_IS_DISABLED=true npm run Desktop_App

# Mobile device tests
ENV=STAGING APPLITOOLS_IS_DISABLED=true npm run Device_App

# Chrome sanity with visual testing
ENV=DEV APPLITOOLS_IS_DISABLED=false npm run App_Sanity
```

#### Component Tests
```bash
# Desktop component tests (functional)
ENV=DEV APPLITOOLS_IS_DISABLED=true npm run FunctionalDesktop

# Device component tests (functional)
ENV=DEV APPLITOOLS_IS_DISABLED=true npm run FunctionalDevice

# Parallel desktop + device execution
ENV=DEV npm run Component_Functional

# Visual testing with Applitools
ENV=DEV APPLITOOLS_IS_DISABLED=false npm run Desktop_Component
```

#### Accessibility Tests
```bash
# Desktop accessibility scan
ENV=DEV npm run A11y_Desktop_Component

# Device accessibility scan
ENV=DEV npm run A11y_Device_Component

# App accessibility testing
ENV=DEV npm run A11y_Desktop_App
```

#### Analytics Tests
```bash
# All analytics tests
ENV=DEV npm run Analytics_Component

# Desktop analytics only
ENV=DEV npm run Analytics_Desktop

# Mobile device analytics only
ENV=DEV npm run Analytics_Device

# Run specific analytics tag
ENV=DEV TAG=@critical npm run Analytics_Tag
```

#### Custom Runs (Tags & Specs)
```bash
# Run specific tag
ENV=DEV TAG=@smoke RUNTESTON=desktop npm run Tag

# Run specific spec file
ENV=DEV SPEC=path/to/spec RUNTESTON=desktop npm run Spec

# App-specific tag run
ENV=DEV TAG=@critical RUNTESTON=chrome npm run App_Tag
```

### Environment Variables Reference

| Variable | Purpose | Values | Example |
|----------|---------|--------|---------|
| `ENV` | Target environment | `DEV`, `STAGING`, `PROD`, or direct URL | `ENV=DEV` |
| `TEST_TYPE` | Test execution type | `Chrome_App_Visual`, `Desktop_Component_Visual`, `Device_Component_Visual`, `A11y_Desktop_Component`, etc. | `TEST_TYPE=Desktop_Component_Visual` |
| `RUNTESTON` | Platform filter for custom runs | `desktop`, `device`, `chrome` | `RUNTESTON=desktop` |
| `WORKERS` | Parallel worker count | `1-10` | `WORKERS=5` |
| `APPLITOOLS_IS_DISABLED` | Enable/disable visual testing | `true`, `false` | `APPLITOOLS_IS_DISABLED=false` |
| `BATCH_NAME` | Applitools batch name | Any string | `BATCH_NAME=Sprint_23` |
| `SPEC` | Specific spec file to run | File path | `SPEC=.features-gen/example.spec.js` |
| `TAG` | BDD tag filter | `@smoke`, `@critical`, `@regression` | `TAG=@smoke` |

---

## 📊 Reports & Results

### Playwright HTML Report
```bash
npx playwright show-report
```
Navigate to `playwright-report/index.html` for interactive test results with screenshots, traces, and videos.

### Allure Reports (Recommended)

Experience **stunning, enterprise-grade reports** with historical trends:

```bash
# Generate the report
npm run allure:generate

# Open in your browser
npm run open-report
```

**What you get:**
- 📈 **Test trend analysis** over time
- 🎯 **Categorized failures** (timeouts, 404s, server errors, accessibility violations)
- 📸 **Screenshots & videos** of failures
- 🏷️ **Test severity** and tagging
- 📦 **Environment metadata** (OS, Node version)
- 🔄 **Historical comparison** across test runs

---

## 📁 Project Structure

```
playwright-automation-framework/
├── config/
│   ├── env_config/
│   │   └── env.env                 # Environment URLs & API keys
│   ├── applitools-config.ts        # Applitools configuration
│   ├── axe-config.ts               # Accessibility testing config
│   ├── fixture.ts                  # BDD fixtures & hooks
│   └── world.ts                    # World object for dependency injection
├── test/
│   ├── app/                        # Application E2E tests
│   │   ├── features/
│   │   │   ├── desktop/            # Desktop-specific features
│   │   │   │   └── example-visual.feature
│   │   │   └── device/             # Device-specific features
│   │   │       └── example-visual.feature
│   │   ├── page-objects/           # Page Object Models
│   │   │   └── example-page.ts
│   │   ├── step-definitions/       # Step implementations
│   │   │   └── example-steps.ts
│   │   └── test-data/              # Test data files
│   │       └── pageUrl.json
│   ├── components/                 # Component isolation tests
│   │   └── example-component/
│   │       ├── desktop/
│   │       │   ├── example-component.feature
│   │       │   └── desktop-example-component.ts
│   │       ├── device/
│   │       │   ├── example-component.feature
│   │       │   └── device-example-component.ts
│   │       ├── example-component-common-steps.ts
│   │       ├── example-component-pageobject.ts
│   │       └── example-component.json
│   ├── accessibility/              # WCAG compliance tests
│   │   ├── app/
│   │   │   ├── app-a11y.feature
│   │   │   └── app-a11y-steps.ts
│   │   └── components/
│   │       ├── component-a11y.feature
│   │       ├── component-a11y-steps.ts
│   │       └── component-urls.json
│   └── analytics/                  # DataLayer event validation
│       └── components/
│           ├── analytics-common-step.ts    # Shared Given/Then steps
│           └── example-component-analytics/ # Template example
│               ├── example-component-analytics.feature
│               ├── example-component-analytics-step.ts
│               ├── example-component-pageobject.ts
│               └── example-component.json   # URLs + expected events
├── utils/
│   ├── app-testdir.ts              # App test directory config
│   ├── component-testdir.ts        # Component test directory config
│   ├── accessibility-testdir.ts    # A11y test directory config
│   ├── analytics-testdir.ts        # Analytics test directory config
│   ├── datalayer-util.ts           # DataLayer operations
│   ├── analytics-logger.ts         # Analytics event logging
│   ├── env-util.ts                 # Environment management
│   ├── generic-utils.ts            # Reusable utilities
│   ├── allure-util.ts              # Allure metadata helpers
│   ├── report-history.ts           # Report history automation
│   ├── applitools-command.ts       # Applitools Eyes wrapper
│   ├── applitools-app-name.ts      # Dynamic app naming
│   ├── applitools-batch-setup.ts   # Batch configuration
│   └── applitools-browser-config.ts # Browser configs for visual testing
├── app.playwright.config.ts        # Application E2E config
├── component.playwright.config.ts  # Component testing config
├── accessibility.playwright.config.ts # Accessibility testing config
├── analytics.playwright.config.ts  # Analytics testing config
├── package.json                    # Dependencies & scripts
└── tsconfig.json                   # TypeScript configuration
```

---

## 🎯 Configuration Files

### Four Specialized Playwright Configs

#### 1. `app.playwright.config.ts` - Application E2E Testing
- **Purpose**: Full application end-to-end testing
- **Projects**: Chrome, Firefox, Safari, iPad, iPhone
- **Features**: Optional Applitools integration, storage state for auth
- **Timeouts**: 300s test, 60s expect
- **Use Case**: Testing complete user journeys across the application

#### 2. `component.playwright.config.ts` - Component Isolation Testing
- **Purpose**: Test individual components in isolation
- **Projects**: Desktop (1920x1080), Device (Pixel 7)
- **Features**: Conditional Applitools reporter, security flags for iframe testing
- **Timeouts**: 300s test, 30s expect
- **Use Case**: Storybook/component library testing, visual regression

#### 3. `accessibility.playwright.config.ts` - WCAG Compliance Testing
- **Purpose**: Automated accessibility scanning
- **Projects**: Desktop and Device
- **Features**: Allure categories for violation severity, fully parallel
- **Timeouts**: 120s test, 30s expect
- **Use Case**: WCAG AA/AAA compliance validation

#### 4. `analytics.playwright.config.ts` - DataLayer Event Validation
- **Purpose**: Validate analytics tracking implementation
- **Projects**: Desktop and Device
- **Features**: Allure reporter with event payload logging, dataLayer utilities
- **Timeouts**: 120s test, 30s expect
- **Use Case**: GTM/Google Analytics event validation, tracking QA

---

## 🧠 Smart Test Directory Utilities

### How It Works

The framework uses **intelligent test directory utilities** that dynamically route tests based on environment variables. This enables:

- **Dynamic test path switching** without code changes
- **Parallel desktop + device execution** with separate BDD gen outputs
- **Tag and spec-based filtering** for flexible test runs
- **Execution type awareness** for Applitools batch naming

### Example Flow

1. **User sets environment variable:**
   ```bash
   ENV=DEV TEST_TYPE=Desktop_Component_Visual npm run Desktop_Component
   ```

2. **component-testdir.ts reads TEST_TYPE and returns:**
   ```typescript
   {
     features: ['./test/components/**/desktop/**/*.feature'],
     steps: ['./test/components/**/desktop/**/*.ts', './test/components/**/*.ts'],
     outputDir: '.features-gen-desktop',
     executionType: 'desktop',
     testName: 'Desktop_Component_Visual'
   }
   ```

3. **BDD gen creates spec files in `.features-gen-desktop/`**

4. **Tests run against desktop feature set only**

### Parallel Execution

Run desktop and device tests simultaneously:
```bash
ENV=DEV npm run Component_Functional
```

This executes:
- Desktop tests → `.features-gen-desktop/`
- Device tests → `.features-gen-device/`

No conflicts, full parallelization! 🚀

---

## 🎨 Writing Tests: The BDD Way

### 1. Create a Feature File

**Desktop Feature** (`test/components/button/desktop/button.feature`):
```gherkin
Feature: Desktop - Button Component

  @button @critical @visual
  Scenario: Button displays all variations correctly
    Given I am on the button "allVariations" page
    When Captured all button styles displayed in the "Button All Variations"
    Then The screenshot should match the baseline

  @button @functional
  Scenario: Button click interaction
    Given I am on the button "primaryButton" page
    When I click on primaryButton
    Then User should navigate to URL "buttonUrl"
```

**Device Feature** (`test/components/button/device/button.feature`):
```gherkin
Feature: Device - Button Component

  @button @critical @visual
  Scenario: Button displays correctly on mobile
    Given I am on the button "allVariations" page
    When Captured all button styles displayed in the "Button Mobile Variations"
    Then The screenshot should match the baseline
```

### 2. Create Page Object

```typescript
// test/components/button/button-pageobject.ts
import { Locator, Page } from "@playwright/test";

/**
 * TEMPLATE: Button Component Page Object
 * 
 * Customize this file by:
 * 1. Rename class to match your component
 * 2. Update locators to match your application
 * 3. Add methods for component interactions
 */
class ButtonComponent {
  page: Page;
  primaryButton: Locator;
  secondaryButton: Locator;
  iconButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.primaryButton = page.locator("button.btn-primary");
    this.secondaryButton = page.locator("button.btn-secondary");
    this.iconButton = page.locator("button.btn-icon");
  }
}

export default ButtonComponent;
```

### 3. Implement Common Step Definitions

```typescript
// test/components/button/button-common-steps.ts
import { Given, When, Then, Before } from "../../../config/fixture";
import { getBaseUrl } from "../../../utils/env-util";
import { ApplitoolsCommand } from "../../../utils/applitools-command";
import ButtonComponent from "./button-pageobject";

const pageUrl = JSON.parse(JSON.stringify(require("./button.json")));

let applitools: ApplitoolsCommand;
let button: ButtonComponent;

Before(async function () {
  button = new ButtonComponent(this.page);
  applitools = new ApplitoolsCommand(this.page, this.eyes, this.testInfo);
});

Given("I am on the button {string} page", async function (pageName: string) {
  await this.page.goto(getBaseUrl() + pageUrl[pageName]);
});

When(
  "Captured all button styles displayed in the {string}",
  async function (screenshotName: string) {
    await applitools.takefullpagescreenshot(screenshotName);
  }
);

When("I click on primaryButton", async function () {
  await button.primaryButton.click();
});

Then("User should navigate to URL {string}", async function (url: string) {
  await this.expect(this.page).toHaveURL(pageUrl[url]);
});
```

### 4. Desktop/Device Specific Steps (Optional)

```typescript
// test/components/button/desktop/desktop-button.ts
import { When } from "../../../../config/fixture";

// Desktop-specific step definitions if needed
When("I hover on primaryButton", async function () {
  const button = this.page.locator("button.btn-primary");
  await button.hover();
});
```

---

## ♿ Accessibility Testing

Built-in **WCAG compliance checking** ensures your application is accessible to everyone:

### Scenario Outline Pattern

```gherkin
Feature: Component Accessibility Test

  @critical @accessibility @wcag-aa
  Scenario Outline: Component WCAG AA Compliance "<component>.<variant>"
    Given I am on the component "<component>" "<variant>" page for accessibility check
    Then The component should have <violations> WCAG AA violations

    Examples:
      | component | variant       | violations |
      | button    | primary       | 0          |
      | button    | secondary     | 0          |
      | button    | allVariations | 1          |
      | card      | default       | 0          |
```

### Step Implementation

```typescript
import { Given, Then } from "../../../../config/fixture";
import { AxeTest } from "../../../../config/axe-config";
import { getBaseUrl } from "../../../../utils/env-util";

const componentUrls = JSON.parse(
  JSON.stringify(require("./component-urls.json"))
);

let axeTestInstance: AxeTest;

Given(
  "I am on the component {string} {string} page for accessibility check",
  async function (component: string, variant: string) {
    axeTestInstance = new AxeTest(this.page);
    const url = componentUrls[component][variant];
    await this.page.goto(getBaseUrl() + url);
  }
);

Then(
  "The component should have {int} WCAG AA violations",
  async function (expectedViolations: number) {
    const results = await axeTestInstance.checkAAGuidelines();
    
    if (results.violations.length !== expectedViolations) {
      console.log("Violations found:", JSON.stringify(results.violations, null, 2));
    }
    
    this.expect(results.violations).toHaveLength(expectedViolations);
  }
);
```

### AxeTest Methods

```typescript
// Check entire page for WCAG AA compliance
const results = await axeTestInstance.checkAAGuidelines();

// Check specific element
const buttonResults = await axeTestInstance.checkAAGuidelinesOnElement('.submit-btn');

// Check with AAA standards (highest)
const strictResults = await axeTestInstance.checkAAAGuidelines();

// Exclude elements from check
const filteredResults = await axeTestInstance.checkAAGuidelinesExcludingElement('.third-party-widget');

// Disable specific rules
const customResults = await axeTestInstance.checkAAGuidelinesDisablingRules(['color-contrast']);
```

**Supported Standards:**
- WCAG 2.0 Level A, AA, AAA
- WCAG 2.1 Level A, AA, AAA
- WCAG 2.2 Level A, AA, AAA

---

## 📈 Analytics Testing

Validate **dataLayer events** (Google Tag Manager / Google Analytics) to ensure tracking implementation is correct:

### What is Analytics Testing?

Analytics testing validates that JavaScript tracking events fire correctly when users interact with your application. This ensures marketing, product, and analytics teams receive accurate data.

**Supported Event Types:**
- `content_in_viewport` — Fires when a component becomes visible in the viewport
- `content_cta_click` — Fires when a user clicks a call-to-action button
- `content_control_interaction` — Fires when a user interacts with form controls (checkbox, radio, etc.)

### Test Structure

```gherkin
Feature: Example Component - DataLayer Analytics

  @analytics @exampleComponent @inViewport @critical
  Scenario: Verify content_in_viewport event when component is visible
    Given I am on the "example-component" analytics "defaultPage" page
    Then the dataLayer should contain expected "content_in_viewport" event

  @analytics @exampleComponent @ctaClick @actionCompletion @critical
  Scenario: Verify content_cta_click and action_completion events on component interaction
    Given I am on the "example-component" analytics "defaultPage" page
    When I enter a valid email in the component
    And I check the consent checkbox
    And I click the submit button
    Then the dataLayer should contain expected "content_cta_click" event
    Then the dataLayer should contain expected "action_completion" event
```

### Step Implementation

```typescript
import { Given, Then, Before } from "../../../config/fixture";
import { getBaseUrl } from "../../../utils/env-util";
import { DataLayerUtils } from "../../../utils/datalayer-util";
import { AnalyticsLogger } from "../../../utils/analytics-logger";

let dataLayerUtils: DataLayerUtils;
let currentTestData: any;

Before(async function () {
  dataLayerUtils = new DataLayerUtils(this.page);
});

Given(
  "I am on the {string} analytics page",
  async function (dataKey: string) {
    const testData = JSON.parse(
      JSON.stringify(require("./component.json"))
    );
    currentTestData = testData;
    const url = getBaseUrl() + testData[dataKey];
    await this.page.goto(url);
    await this.page.waitForLoadState("networkidle");
  }
);

Then(
  "the dataLayer should contain expected {string} event",
  async function (eventType: string) {
    const expected = currentTestData[eventType];
    const actual = await dataLayerUtils.findDataLayerEvent(expected.event);

    // Log to console + Allure report
    await AnalyticsLogger.logDataLayerEvent(eventType, actual, expected);

    this.expect(actual, `Event "${expected.event}" not found`).toBeDefined();
    this.expect(actual).toMatchObject(expected);

    // Clear dataLayer for next assertion
    await dataLayerUtils.clearDataLayer();
  }
);
```

### Test Data Format

```json
{
  "defaultPage": "/components/example?variant=default",
  "validEmail": "test@example.com",
  "content_in_viewport": {
    "event": "content_in_viewport",
    "parameters": {
      "content": {
        "name": "Example Component",
        "type": "Component",
        "variant": "Default",
        "page": "/components/example"
      }
    }
  },
  "content_cta_click": {
    "event": "content_cta_click",
    "parameters": {
      "content": {
        "name": "Example Component",
        "type": "Component",
        "variant": "Default",
        "page": "/components/example"
      },
      "cta": {
        "type": "Button",
        "text": "Submit",
        "url": "No Value Defined",
        "destination": "Internal"
      },
      "input": {
        "selection": "Opt-in: true"
      }
    }
  },
  "action_completion": {
    "event": "action_completion",
    "parameters": {
      "content": {
        "page": "/components/example"
      },
      "response": {
        "type": "Form",
        "status": "Success"
      }
    }
  }
}
```

### DataLayer Utilities

```typescript
// Get all dataLayer events
const events = await dataLayerUtils.getDataLayer();

// Find specific event by name
const ctaEvent = await dataLayerUtils.findDataLayerEvent("content_cta_click");

// Clear dataLayer (for sequential tests)
await dataLayerUtils.clearDataLayer();
```

### Logging & Reporting

Analytics tests automatically log detailed event information to:
- **Console** — Formatted comparison of expected vs. actual events
- **Allure Reports** — JSON attachments with full event payloads

```
============================================================
  DATALAYER EVENT: content_cta_click
============================================================
  Status: ✅ Found
  Event Name: content_cta_click

  Expected:
  {
    "event": "content_cta_click",
    "parameters": { ... }
  }

  Actual:
  {
    "event": "content_cta_click",
    "parameters": { ... }
  }
============================================================
```

---

## 👁️ Visual Testing with Applitools (Optional)

### Enabling Applitools

1. **Set API key** in `config/env_config/env.env`:
   ```bash
   APPLITOOLS_API_KEY=your_api_key_here
   ```

2. **Run tests with visual testing enabled**:
   ```bash
   ENV=DEV APPLITOOLS_IS_DISABLED=false npm run Desktop_Component
   ```

### Configuration

Edit `config/applitools-config.ts` to customize:
- Match levels (Strict, Content, Layout)
- Ignore regions
- Viewport sizes
- Browser configurations

### Batch Management

Batches are automatically named based on:
- `BATCH_NAME` environment variable
- Execution type (Desktop/Device)
- Test name

---

## 🛠️ Utilities Reference

### GenericUtils Class

Reusable helper methods for common test scenarios:

```typescript
import { GenericUtils } from "../../../utils/generic-utils";

const utils = new GenericUtils(page);

// Pagination
await utils.clickNextChevronArrowUntilLast(nextArrow);
await utils.clickEachPageButtonToLast(buttons, activeItem);

// Keyboard navigation (for accessibility)
await utils.pressTabUntilElementFocused(targetElement);

// Cookie acceptance
await utils.acceptCookies(cookieBanner, acceptButton);

// Scrolling
await utils.scrollToBottomAndBack();

// Modal interactions
await utils.modalScroll(modalLocator, page);
```

---

## 📚 Best Practices

✅ **Organize by desktop/device** - Separate feature files enable parallel execution  
✅ **Use common-steps pattern** - Share step definitions across desktop and device  
✅ **Write descriptive scenarios** - Make them readable by non-technical stakeholders  
✅ **Keep Page Objects simple** - One component/page = one Page Object class  
✅ **Externalize test data** - Use JSON files for URLs and test data  
✅ **Tag appropriately** - Use `@smoke`, `@regression`, `@critical` for filtering  
✅ **Run accessibility checks** - Include WCAG tests in your CI/CD pipeline  
✅ **Review Allure trends** - Monitor test health over time  
✅ **Use environment variables** - Make tests environment-agnostic  

---

## 🔧 Advanced Features

### Parallel Desktop + Device Execution

```bash
# Runs both simultaneously without conflicts
ENV=DEV npm run Component_Functional
```

### Tag-Based Filtering

```bash
# Run only smoke tests on desktop
ENV=DEV TAG=@smoke RUNTESTON=desktop npm run Tag

# Run critical tests on device
ENV=DEV TAG=@critical RUNTESTON=device npm run Tag
```

### Spec-Based Runs

```bash
# Run specific generated spec file
ENV=DEV SPEC=.features-gen-desktop/button.spec.js RUNTESTON=desktop npm run Spec
```

### Direct URL Testing (Feature Branches)

```bash
# Test against a feature branch URL directly
ENV=https://feature-branch-123.example.com npm run Desktop_Component
```

### Debugging

```bash
# Debug mode with Playwright Inspector
npx playwright test --debug --config component.playwright.config.ts

# UI mode for visual debugging
npx playwright test --ui --config component.playwright.config.ts
```

---

## 🧹 Maintenance Commands

```bash
# Clean all generated files and reports
npm run clean

# Generate Allure report
npm run allure:generate

# Open Allure report
npm run open-report

# Install/update browsers
npx playwright install
```

---

## 🎓 Tech Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| **Playwright** | Cross-browser automation engine | ^1.57.0 |
| **TypeScript** | Type-safe test development | ^5.9.3 |
| **playwright-bdd** | BDD/Gherkin support | ^8.4.2 |
| **Allure** | Enterprise reporting | ^3.2.1 |
| **axe-core** | Accessibility testing | ^4.10.1 |
| **Applitools Eyes** | Visual testing (optional) | ^1.42.4 |
| **cross-env** | Cross-platform env variables | ^7.0.3 |

---

## 🤝 Contributing

We welcome contributions! Whether it's bug fixes, new features, or documentation improvements:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the ISC License.

---

## 🎓 Learn More

- [Playwright Documentation](https://playwright.dev)
- [BDD with Playwright](https://github.com/vitalets/playwright-bdd)
- [Allure Reports](https://docs.qameta.io/allure/)
- [axe-core Accessibility](https://github.com/dequelabs/axe-core)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Applitools Eyes](https://applitools.com/docs/api/eyes-sdk/index-gen/root-introduction.html)

---

## 🚦 Quick Reference Card

### Most Common Commands

```bash
# Desktop functional tests
ENV=DEV APPLITOOLS_IS_DISABLED=true npm run FunctionalDesktop

# Device functional tests  
ENV=DEV APPLITOOLS_IS_DISABLED=true npm run FunctionalDevice

# Parallel desktop + device
ENV=DEV npm run Component_Functional

# Accessibility scan
ENV=DEV npm run A11y_Desktop_Component

# Tag-based run
ENV=DEV TAG=@smoke RUNTESTON=desktop npm run Tag

# Visual testing
ENV=DEV APPLITOOLS_IS_DISABLED=false npm run Desktop_Component

# Generate reports
npm run allure:generate && npm run open-report
```

---

<div align="center">

**Built with ❤️ for Quality Engineers**

*Automate with confidence. Test with precision. Ship with quality.*

</div>
