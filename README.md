# Playwright E2E Tests: Create contact, Update Contact, Delete contact, and Search for contact

This project contains end-to-end tests focusing on:

- Create contact   
- Update existing contact  
- Delete and restore contact
- Search for contact 

All tests are written using the [Playwright](https://playwright.dev/) testing library with TypeScript.

---

## Project Structure

### tests/
This folder contains all Playwright test specifications.

### pages/
This folder follows the Page Object Model (POM) pattern. 

#### README.md
The main documentation file for your project. It describes the purpose of the test suite, how to install dependencies, run tests, view reports.

---

## Prerequisites

Before running the tests, ensure the following tools are installed on your system:

- [Node.js](https://nodejs.org/) (version 18+ recommended)  
- [npm](https://www.npmjs.com/) (comes with Node.js)  

---

## Getting Started: Setup Instructions

1. **Clone the repository**:

    ```bash
    git clone git@github.com:Injeevskaya/crm-automation
    ```

2. **Install project dependencies from package.json**:

    ```bash
    npm install
    ```

3. **Install Playwright and required browsers**:

    ```bash
    npx playwright install
    ```

4. **Running the Tests**:

    ```bash
    npx playwright test
    ```
5. **Run a specific test file**: 

    ```bash
    npx playwright test tests/contactCreation.spec.ts
    ```

6. **Viewing the Test Report**:

    To open the latest test report:

    ```bash
    npx playwright show-report
    ```

6. **CI Integration with GitHub Actions**:

    ToDo: nice to have

---

## Test deliverables

- Test Plan: - Test Plan_CRM Contacts Management.pdf
- Test cases&DefectReport: Test Cases_Defect Report.xlsx


## Technologies Used

- Playwright
- TypeScript
- Node.js / npm
