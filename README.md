# DevOps Assignment - Adder Application

**Name:** Shane Colton  
**Course:** Year 4, Semester 7 - DevOps  
**College:** Atlantic Technological University (ATU)

## About the Project

This is a simple Java web application made with Spring Boot. It lets the user enter two numbers on a web page and adds them together.

The main purpose of the assignment is to show DevOps practices such as using Git and GitHub with branches, unit testing, test coverage, repository security and creating an SBOM.

## Technologies Used

- Java 21
- Spring Boot
- Thymeleaf
- Maven
- JUnit 5
- Git and GitHub
- Visual Studio Code

## Project Structure

```
DevOpsAssignment/
├── .github/dependabot.yml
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
├── docs/sbom.json
├── .gitignore
├── LICENSE
├── README.md
└── SECURITY.md
```

## How to Run

1. Clone the repository:
   ```
   git clone https://github.com/shaneColt/DevOpsAssignment.git
   ```
2. Go into the project folder:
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
- `addTwoPositiveNumbers` - checks that 3 + 5 = 8
- `addTwoNegativeNumbers` - checks that -2 + -3 = -5

`AdderTestSuite.java` is a test suite that runs both tests together.

To run one test on its own:
```
mvn test -Dtest=AdderTest#addTwoPositiveNumbers
```

To run the test suite:
```
mvn test -Dtest=AdderTestSuite
```

Test coverage was checked in VS Code using the "Run Tests with Coverage" option in the Testing panel.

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


## Calculator

A basic calculator made with HTML, CSS and JavaScript. It is in the `calculator` folder.

It can add, subtract, multiply and divide two numbers. The C button clears the calculator, and dividing by zero shows "Error".

To use it, open `calculator/index.html` in a web browser.

The work for the calculator was planned and tracked using a GitHub Project board with 10 issues.