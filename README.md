# 🎭 Auto-Playwright: Enterprise Test Automation Framework

> **A powerful, scalable test automation framework built on Playwright, combining BDD methodology with modern TypeScript—designed for quality teams who demand excellence.**

---

## 🌟 Why Auto-Playwright?

In today's fast-paced development environment, quality can't be an afterthought. Auto-Playwright empowers your team with a **battle-tested framework** that makes test automation both **intuitive and powerful**.

### ✨ Key Highlights

- **🗣️ Behavior-Driven Development** - Write tests in plain English using Gherkin syntax, making them accessible to everyone from developers to product managers
- **♿ Built-in Accessibility Testing** - Ensure WCAG 2.0/2.1/2.2 compliance (AA/AAA) with integrated axe-core scanning
- **🎯 Dual Testing Modes** - Seamlessly switch between full application E2E testing and isolated component testing
- **🌍 Multi-Environment Support** - Run tests across Development, Canary, and Production environments with a single command
- **🚀 Parallel Execution** - Maximize efficiency with configurable worker pools
- **📊 Rich Reporting** - Beautiful Allure reports with historical trends, plus Playwright's native HTML reports
- **🎨 Page Object Model** - Maintainable, scalable test architecture following industry best practices
- **🔄 Cross-Browser Testing** - Automated testing across Chrome, Firefox, Safari, and mobile viewports

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    BDD Feature Files                         │
│              (Human-Readable Scenarios)                      │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                 Step Definitions                             │
│         (Glue Code Connecting Features to Logic)            │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                  Page Objects                                │
│         (Encapsulated UI Element Selectors)                 │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                 Playwright Engine                            │
│         (Cross-Browser Automation Power)                     │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 16+ and npm
- Modern terminal (macOS/Linux/Windows WSL)

### Installation

**1. Clone the repository**
```bash
git clone <repository-url>
cd auto-playwright
```

**2. Install dependencies**
```bash
npm install
```

**3. Install Playwright browsers**
```bash
npx playwright install
```

✅ **You're all set!** Time to run your first test.

---

## 🎮 Running Tests

### Quick Commands

#### Application Testing
```bash
# Smoke tests on Canary environment (Chrome)
npm run app:canary:smoke

# Full regression suite
npm run app:regression

# Smoke tests with Chrome specifically
npm run app:chrome:smoke
```

#### Component Testing
```bash
# Test individual components (Storybook)
npm run dev:component
```

#### Accessibility Testing
```bash
# Check WCAG compliance
npm run accessibility:check

# Run with Playwright UI mode
npm run accessibility:check:ui

# Debug accessibility issues
npm run accessibility:check:debug
```

### Environment Variables

Control test execution with powerful environment variables:

| Variable | Purpose | Values | Default |
|----------|---------|--------|---------|
| `ENV` | Target environment | `CANARY`, `DEV`, `STAGE` | `CANARY` |
| `TEST_TYPE` | Test suite type | `app`, `storybook` | `app` |
| `WORKERS` | Parallel worker count | `1-10` | `5` |

**Example:**
```bash
cross-env ENV=DEV TEST_TYPE=app WORKERS=3 npx playwright test
```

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
npm run generate-report

# Open in your browser
npm run open-report
```

**What you get:**
- 📈 **Test trend analysis** over time
- 🎯 **Categorized failures** (timeouts, 404s, server errors)
- 📸 **Screenshots & videos** of failures
- 🏷️ **Test severity** and tagging
- 📦 **Environment metadata** (OS, Node version)
- 🔄 **Historical comparison** across test runs

---

## 📁 Project Structure

```
auto-playwright/
├── config/
│   ├── env_config/
│   │   └── env.env                 # Environment URLs
│   ├── axe-config.ts               # Accessibility configuration
│   └── fixture.ts                  # Test fixtures & BDD hooks
├── test/
│   ├── app/                        # Application E2E tests
│   │   ├── features/               # Gherkin feature files
│   │   │   ├── homepage.feature
│   │   │   ├── header.feature
│   │   │   └── childWindow.feature
│   │   ├── page-objects/           # Page Object Models
│   │   │   ├── homepage.ts
│   │   │   └── childWindow.ts
│   │   ├── step-definations/       # Step implementations
│   │   │   ├── homepage.ts
│   │   │   └── childWindow.ts
│   │   └── test-data/              # Test data files
│   │       └── pageUrl.json
│   └── storybook/                  # Component tests
│       └── components/
│           └── button/
│               ├── button.feature
│               ├── button_wcag.feature
│               ├── button-pageobject.ts
│               ├── button.ts
│               ├── button_wcag.ts
│               └── button.json
├── utils/
│   ├── allure-util.ts              # Allure metadata helpers
│   ├── env-util.ts                 # Environment management
│   ├── generic-utils.ts            # Reusable utilities
│   ├── report-history.ts           # Report history automation
│   └── testdir-util.ts             # Test directory config
├── playwright.config.ts            # Main Playwright configuration
├── package.json                    # Dependencies & scripts
└── tsconfig.json                   # TypeScript configuration
```

---

## 🎯 Writing Tests: The BDD Way

### 1. Create a Feature File

```gherkin
Feature: User Login

  @smoke @critical
  Scenario: Successful login with valid credentials
    Given I am on the "login" page
    When I enter username "test@example.com"
    And I enter password "SecurePass123"
    And I click the login button
    Then I should see the dashboard
    And my username should be displayed
```

### 2. Create Page Object

```typescript
// page-objects/login.ts
import { Locator, Page } from "@playwright/test";

class LoginPage {
  page: Page;
  usernameInput: Locator;
  passwordInput: Locator;
  loginButton: Locator;
  userProfile: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByLabel('Email');
    this.passwordInput = page.getByLabel('Password');
    this.loginButton = page.locator("button[type='submit']");
    this.userProfile = page.locator(".user-profile");
  }
}

export default LoginPage;
```

### 3. Implement Step Definitions

```typescript
// step-definations/login.ts
import { Given, When, Then } from '../../../config/fixture';
import LoginPage from '../page-objects/login';

let loginPage: LoginPage;

Given('I am on the {string} page', async function (pageId: string) {
  loginPage = new LoginPage(this.page);
  await this.page.goto(getBaseUrl() + pageUrl[pageId]);
});

When('I enter username {string}', async function (username: string) {
  await loginPage.usernameInput.fill(username);
});

Then('I should see the dashboard', async function () {
  await expect(loginPage.userProfile).toBeVisible();
});
```

---

## ♿ Accessibility Testing

Built-in **WCAG compliance checking** ensures your application is accessible to everyone:

```typescript
import { AxeTest } from '../../../../config/axe-config';

let axeTestInstance: AxeTest;

// Check entire page
const results = await axeTestInstance.checkAAGuidelines();
expect(results.violations).toEqual([]);

// Check specific element
const buttonResults = await axeTestInstance.checkAAGuidelinesOnElement('.submit-btn');

// Check with AAA standards
const strictResults = await axeTestInstance.checkAAAGuidelines();

// Exclude elements from check
const filteredResults = await axeTestInstance.checkAAGuidelinesExcludingElement('.third-party-widget');
```

**Supported Standards:**
- WCAG 2.0 Level A, AA, AAA
- WCAG 2.1 Level A, AA, AAA
- WCAG 2.2 Level A, AA, AAA

---

## 🔧 Configuration

### Browser Configuration

Configured for **Chrome, Firefox, and Safari** out of the box. Mobile viewports (iPad, iPhone) are available via the config:

```typescript
// playwright.config.ts
projects: [
  { name: 'chrome', use: { browserName:'chromium' } },
  { name: 'firefox', use: { browserName:'firefox' } },
  { name: 'iPad', use: { ...devices['iPad Pro 11'] } },
  { name: 'iPhone', use: { ...devices['iPhone 15 Pro Max'] } },
]
```

### Environment Configuration

Define your environments in `config/env_config/env.env`:

```bash
CANARYBASEURL=https://canary.example.com
DEVBASEURL=https://dev.example.com
STAGEBASEURL=https://stage.example.com
```

---

## 🎨 Advanced Features

### Parallel Execution
Control parallelization via the `WORKERS` environment variable:
```bash
cross-env WORKERS=10 npm run app:regression
```

### Test Tagging & Filtering
Run specific test suites using tags:
```bash
# Run only smoke tests
npx playwright test --grep @smoke

# Run critical tests
npx playwright test --grep @critical

# Exclude flaky tests
npx playwright test --grep-invert @flaky
```

### Debugging
```bash
# Debug mode with Playwright Inspector
npx playwright test --debug

# UI mode for visual debugging
npx playwright test --ui
```

### Screenshots & Videos
- **Screenshots**: Captured automatically on failure
- **Videos**: Available on demand (configured via `playwright.config.ts`)
- **Traces**: Full trace captured on failure for post-mortem analysis

---

## 📈 Reporting Categories

Allure reports automatically categorize failures:

| Category | Detection Pattern |
|----------|------------------|
| **Page Not Found** | Error patterns |
| **Internal Server Error** | 500-level responses |
| **Timeout Errors** | Timeout exceptions |
| **Accessibility** | WCAG violations |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Playwright** | Cross-browser automation engine |
| **TypeScript** | Type-safe test development |
| **playwright-bdd** | BDD/Gherkin support |
| **Allure** | Enterprise reporting |
| **axe-core** | Accessibility testing |
| **cross-env** | Cross-platform env variables |

---

## 📚 Best Practices

✅ **Write descriptive feature scenarios** - Make them readable by non-technical stakeholders  
✅ **Keep Page Objects simple** - One page/component = one Page Object class  
✅ **Use meaningful test data** - Externalize test data in JSON files  
✅ **Tag appropriately** - Use `@smoke`, `@regression`, `@critical` for filtering  
✅ **Run accessibility checks** - Include WCAG tests in your CI/CD pipeline  
✅ **Review Allure trends** - Monitor test health over time  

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

---

<div align="center">

**Built with ❤️ for Quality Engineers**

*Automate with confidence. Test with precision. Ship with quality.*

</div>
