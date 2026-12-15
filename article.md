# SkyLog: How I Built a Drone Flight Log and CAAC Exam Tracker with AWS Amplify

**Author:** Fatao Wang  
**University:** Kunming Metallurgy Vocational University, China  
**Major:** UAV Application Technology  
**Hackathon Category:** Everyday Life  
**Live Demo:** [https://skylog.amplify.app/](https://skylog.amplify.app/)

## The Problem I Wanted to Solve

As a Chinese university student majoring in Unmanned Aerial Vehicle (UAV) Application Technology, drones are part of my everyday life. My studies involve practical flight training, aviation theory, weather analysis, and preparation for the Civil Aviation Administration of China (CAAC) drone pilot certification exam.

Managing all these activities can be surprisingly complicated. Flight records may be scattered across notebooks and spreadsheets, exam preparation requires separate tracking, and checking weather conditions means opening another application.

I wanted a simple tool that could bring these activities together in one place, with a Chinese-language interface designed for students like me.

That idea became **SkyLog**, a lightweight web application that helps drone enthusiasts and UAV students manage their daily training and learning activities.

## What Is SkyLog?

SkyLog combines three essential features into a single web application accessible from a browser.

### 1. Drone Flight Log

The flight log allows users to record their flight activities and maintain a personal training history.

Keeping consistent flight records helps students review their experience, develop better training habits, and understand their progress over time.

For someone pursuing a career in the drone industry, maintaining organized flight records is a valuable professional habit.

### 2. CAAC Exam Progress Tracker

Preparing for the CAAC drone pilot certification exam requires consistent study and careful planning.

SkyLog provides a dedicated space for tracking exam preparation progress. Students can monitor their learning journey and identify areas that require additional attention.

Having flight training and exam preparation together makes it easier to balance practical experience with theoretical knowledge.

### 3. Weather Information and Wind Warnings

Weather conditions are an important consideration in drone operations, especially wind speed.

SkyLog integrates the [Open-Meteo API](https://open-meteo.com/) to retrieve weather information and display wind warnings.

This feature encourages users to check environmental conditions during their planning process. The warnings serve as informational reminders, and pilots must still evaluate actual conditions, aircraft limitations, and applicable regulations.

## How I Built SkyLog

I wanted to keep the application lightweight, understandable, and easy to maintain.

The technology stack is deliberately simple.

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Interface design and layout |
| Vanilla JavaScript | Application logic and interactions |
| localStorage | Browser-based data persistence |
| Open-Meteo API | Weather information |
| AWS Amplify | Web hosting and deployment |

Using `localStorage` allows users to save their records directly in their browser without creating an account or configuring a backend database.

This approach keeps the architecture simple, although data remains limited to the current browser and may be lost if browser storage is cleared.

## Building with AI Assistance

I developed SkyLog with AI assistance throughout the development process.

AI helped me translate my ideas into code, understand JavaScript concepts, improve the interface, troubleshoot problems, and learn how to deploy a web application on AWS.

As a UAV student learning web development, I found AI particularly useful for understanding unfamiliar programming concepts and exploring possible solutions.

My knowledge of drone training helped guide the project's features and priorities.

## Deploying SkyLog with AWS Amplify

AWS Amplify made it straightforward to publish SkyLog online.

For the initial deployment, I used the manual ZIP deployment workflow.

1. Prepared the HTML, CSS, and JavaScript files.
2. Compressed the website files into a ZIP archive.
3. Created an application in AWS Amplify.
4. Uploaded the ZIP archive and started deployment.
5. Accessed the website through its Amplify URL.

I also explored Git-based continuous deployment using an `amplify.yml` configuration file.

For a static website like SkyLog, the configuration can be as simple as the following.

```yaml
version: 1
frontend:
  phases:
    build:
      commands:
        - echo "Deploying SkyLog"
  artifacts:
    baseDirectory: .
    files:
      - '**/*'
```

Connecting a Git repository to Amplify enables automatic deployments whenever updates are pushed to the configured branch. This makes future maintenance much easier.

## What I Learned

Building SkyLog taught me several valuable lessons.

- **Start with a real problem.** My daily experiences as a UAV student gave the project a clear purpose.
- **Keep the architecture simple.** Vanilla JavaScript and browser storage are sufficient for many personal productivity applications.
- **Use AI as a learning partner.** Understanding generated code makes debugging and future improvements easier.
- **Learn cloud deployment early.** AWS Amplify made publishing my project accessible even with limited cloud experience.

## Future Plans

I plan to continue improving SkyLog with additional features, including:

- Cloud synchronization using Amazon DynamoDB.
- User authentication with Amazon Cognito.
- Flight record export to CSV and PDF.
- Training statistics and interactive charts.
- Additional CAAC exam preparation tools.
- English-language support for international users.

## Conclusion

SkyLog started with a small problem in my everyday student life and became an opportunity to explore web development, AI-assisted programming, and AWS cloud technologies.

This project showed me how students from specialized technical fields can use software to solve problems within their own disciplines.

I hope SkyLog can eventually become a useful companion for other UAV students and drone enthusiasts.

**Try SkyLog:** [https://skylog.amplify.app/](https://skylog.amplify.app/)