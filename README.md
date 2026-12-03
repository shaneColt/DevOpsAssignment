# DevOps Assignment – Adder Web Application

![Java](https://img.shields.io/badge/Java-21-orange?logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5.16-brightgreen?logo=springboot)
![Maven](https://img.shields.io/badge/Build-Maven-C71A36?logo=apachemaven)
![JUnit 5](https://img.shields.io/badge/Tests-JUnit%205-25A162?logo=junit5)
![License](https://img.shields.io/badge/License-Apache%202.0-blue)

**Author:** Shane Colton  
**Module:** DevOps, Year 4, Semester 7  
**Institution:** Atlantic Technological University (ATU)

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Technologies Used](#technologies-used)
3. [Project Structure](#project-structure)
4. [Getting Started](#getting-started)
5. [Testing and Test Coverage](#testing-and-test-coverage)
6. [Branching Strategy](#branching-strategy)
7. [Repository Security](#repository-security)
8. [Software Bill of Materials (SBOM)](#software-bill-of-materials-sbom)
9. [License](#license)

---

## Project Overview

This project is a simple Java web application, built with Spring Boot, that adds two numbers together. The user enters two numbers into a web form, and the application calculates and displays the result.

The application itself is deliberately simple. The focus of this assignment is the **DevOps practices** around it:

- Version control with Git and GitHub, using a branching workflow
- Unit testing, test suites and code coverage
- Repository security (security policy, Dependabot, secret scanning, branch protection)
- Supply chain transparency through a Software Bill of Materials (SBOM)

---

## Technologies Used

| Technology | Purpose |
|---|---|
| **Java 21** | Programming language |
| **Spring Boot 3.5.16** | Web application framework |
| **Thymeleaf** | HTML templating for the web page |
| **Maven** | Build tool and dependency management |
| **JUnit 5** | Unit testing framework |
| **JUnit Platform Suite** | Groups tests into a test suite |
| **Git and GitHub** | Version control and remote repository |
| **Visual Studio Code** | Development environment |
| **GitHub Dependabot** | Dependency vulnerability alerts and updates |

---

## Project Structure

```
DevOpsAssignment/
├── .github/
│   └── dependabot.yml              # Dependabot configuration for Maven
├── adder/
│   ├── pom.xml                     # Maven build file and dependencies
│   └── src/
│       ├── main/
│       │   ├── java/com/example/adder/
│       │   │   ├── Adder.java              # Class under test: adds two numbers
│       │   │   ├── AdderApplication.java   # Spring Boot entry point
│       │   │   └── AdderController.java    # Handles web requests
│       │   └── resources/templates/
│       │       └── index.html              # Web page with the input form
│       └── test/
│           └── java/com/example/adder/
│               ├── AdderTest.java          # Unit tests for Adder
│               └── AdderTestSuite.java     # Test suite that runs AdderTest
├── docs/
│   └── sbom.json                   # Software Bill of Materials
├── .gitignore                      # Files excluded from version control
├── LICENSE                         # Apache 2.0 license
├── README.md                       # Project documentation (this file)
└── SECURITY.md                     # Security policy
```

---

## Getting Started

### Prerequisites

- [Java 21 (JDK)](https://adoptium.net/)
- [Apache Maven](https://maven.apache.org/download.cgi)
- [Git](https://git-scm.com/)

### Clone the repository

```bash
git clone https://github.com/shaneColt/DevOpsAssignment.git
cd DevOpsAssignment/adder
```

### Run the application

```bash
mvn spring-boot:run
```

Then open **http://localhost:8080** in your browser, enter two numbers and click **Add**.

---

## Testing and Test Coverage

The project tests one class, `Adder`, which contains the `add(int a, int b)` method.

### Unit tests

| Test | What it checks |
|---|---|
| `addTwoPositiveNumbers` | `3 + 5` returns `8` |
| `addTwoNegativeNumbers` | `-2 + -3` returns `-5` |

### Run a single unit test

```bash
mvn test -Dtest=AdderTest#addTwoPositiveNumbers
```

In VS Code, you can also click the green ▶ button beside a single `@Test` method.

### Run the test suite

`AdderTestSuite` uses the JUnit Platform Suite to run all the tests in `AdderTest` together.

```bash
mvn test -Dtest=AdderTestSuite
```

### Test coverage

Code coverage was measured in VS Code using the Testing panel's **Run Tests with Coverage** option. It shows which lines of the `Adder` class are run by the tests.

---

## Branching Strategy

| Branch | Purpose |
|---|---|
| `main` | Stable, reviewed code. Changes arrive through pull requests. |
| `dev` | Development branch where features are integrated and tested. |
| `unit-tests` | Feature branch used to develop the unit tests. |

**Workflow:**

1. New work is done on a feature branch or on `dev`.
2. Changes are committed and pushed to GitHub.
3. A pull request is opened to merge `dev` into `main`.
4. Branches are **kept, not deleted**, after merging so the history of the work stays visible.

---

## Repository Security

The following security practices have been applied to this repository:

| Practice | Description |
|---|---|
| **Security policy** | [`SECURITY.md`](SECURITY.md) explains how to report vulnerabilities privately. |
| **Dependabot alerts** | GitHub warns when a dependency has a known vulnerability. |
| **Dependabot security updates** | Dependabot opens pull requests to fix vulnerable dependencies. |
| **Dependabot version updates** | [`.github/dependabot.yml`](.github/dependabot.yml) checks Maven dependencies weekly. |
| **Secret scanning and push protection** | GitHub scans for leaked secrets such as API keys and blocks pushes that contain them. |
| **.gitignore** | Environment files, keys, build output and IDE files are kept out of the repository. |
| **Branch ruleset** | Protected branches cannot be deleted or force-pushed. |

Secure coding guidance follows the [OWASP Secure Coding Practices](https://owasp.org/www-project-secure-coding-practices-quick-reference-guide/) checklist.

---

## Software Bill of Materials (SBOM)

An SBOM lists every software component and dependency the project uses. It helps identify vulnerable or out-of-date packages and makes the software supply chain transparent.

The SBOM for this project was exported from GitHub (**Insights → Dependency graph → Export SBOM**) in SPDX JSON format. It is stored at:

📄 [`docs/sbom.json`](docs/sbom.json)

---

## License

This project is licensed under the **Apache License 2.0**. See the [LICENSE](LICENSE) file for details.

---

© 2026 Shane Colton