# DevOps Assignment - Adder Application

**Name:** Shane Colton  
**Course:** Year 4, Semester 7 - DevOps  
**College:** Atlantic Technological University (ATU)

## About the Project

This repository contains two small applications used to show DevOps practices:

- **Adder** - a simple Java web application made with Spring Boot that lets the user enter two numbers on a web page and adds them together.
- **Calculator** - a basic calculator made with HTML, CSS and JavaScript.

The main purpose of the assignment is to show DevOps practices such as using Git and GitHub with branches, unit testing, test coverage, continuous integration with GitHub Actions, repository security, project planning with issues and a project board, and creating an SBOM.

## Technologies Used

- Java 21
- Spring Boot
- Thymeleaf
- Maven
- JUnit 5
- HTML, CSS and JavaScript
- Git and GitHub
- GitHub Actions
- Visual Studio Code

## Project Structure

```
DevOpsAssignment/
├── .github/
│   ├── dependabot.yml
│   └── workflows/ci.yml
├── adder/
│   ├── pom.xml
│   └── src/
│       ├── main/java/com/example/adder/
│       │   ├── Adder.java
│       │   ├── AdderApplication.java
│       │   └── AdderController.java
│       ├── main/resources/templates/index.html
│       └── test/java/com/example/adder/
│           ├── AdderTest.java
│           └── AdderTestSuite.java
├── calculator/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── docs/sbom.json
├── .gitignore
├── LICENSE
├── README.md
└── SECURITY.md
```

## How to Run the Adder Application

1. Clone the repository:
   ```
   git clone https://github.com/shaneColt/DevOpsAssignment.git
   ```
2. Go into the adder folder:
   ```
   cd DevOpsAssignment/adder
   ```
3. Run the application:
   ```
   mvn spring-boot:run
   ```
4. Open http://localhost:8080 in a browser.

## Testing

The class being tested is `Adder`, which has a method `add(int a, int b)`.

There are two unit tests in `AdderTest.java`:
- `addTwoNumbers` - checks that 3 + 5 = 8
- `handlesIntegerBoundariesPredictably` - checks that adding 0 to the largest and smallest int values gives the same value back

`AdderTestSuite.java` is a test suite that runs both tests together.

To run one test on its own (from the `adder` folder):
```
mvn test -Dtest=AdderTest#addTwoNumbers
```

To run the test suite:
```
mvn test -Dtest=AdderTestSuite
```

Test coverage was checked in VS Code using the "Run Tests with Coverage" option in the Testing panel.

## GitHub Actions (CI)

A GitHub Actions workflow (`.github/workflows/ci.yml`) was set up for continuous integration. It runs automatically when code is pushed to `main`, `dev` or `unit-tests`, or when a pull request is opened into `main`. It can also be run manually from the Actions tab.

The workflow has two jobs:
- **Build and test Adder** - sets up Java 21 and runs the unit tests with Maven
- **Check Calculator** - checks the calculator's JavaScript for syntax errors

The workflow was added partway through the project, so runs on the Actions tab start from that point. Earlier work can be seen in the commit history, pull requests, issues and the project board.

## Calculator

A basic calculator made with HTML, CSS and JavaScript. It is in the `calculator` folder.

It can add, subtract, multiply and divide two numbers. The C button clears the calculator, and dividing by zero shows "Error".

To use it, open `calculator/index.html` in a web browser.

## Project Board

The calculator work was planned using a GitHub Project board (Calculator Project) with 10 issues. Each issue was moved from Todo to In Progress to Done, and each commit message references its issue number (for example `closes #8`) so the code is linked to the issue it completes.

## Branches

- `main` - the stable version of the project
- `dev` - the development branch where changes are made first
- `unit-tests` - the branch used for creating the unit tests

Changes are made on `dev` or a feature branch and then merged into `main` using a pull request. Branches are not deleted after merging so the work can be seen.

## Security

The following was set up to secure the repository:
- A security policy (`SECURITY.md`) explaining how to report vulnerabilities
- Dependabot alerts, security updates and version updates (`.github/dependabot.yml`)
- Secret scanning and push protection
- A `.gitignore` file to stop secret files, environment files and build files being uploaded
- A branch ruleset to stop protected branches being deleted or force pushed

## SBOM

A Software Bill of Materials (SBOM) lists all the software components and dependencies used in the project. It was exported from GitHub using Insights > Dependency graph > Export SBOM and is saved in the `docs` folder as `sbom.json`.

## License

This project uses the Apache 2.0 License.