### Introduction

An informal note to begin with, hello and thank you for reading and reviewing the test library I have created for you. I had a lot of fun completeting the exercise and allowed me to prototype new ideas that I have been working to implement and think beyond my current role.

A quick disclaimer before we start, the file directory is a bit different from what I am usually used to as there is production code that is present in the repository which allows me put code in a dedicated "test", "e2e" or "playwright" folder. Because of the scale of the project, this has not be done to extent that I would usually would do. As the project extends I would think about refactoring the directories as challenges in terms or organisation and code abstraction progresses.

You may also notice that there are multiple test result folders when you execute the tests. This is done intentionally. I was prototyping with Allure reports for accessibility testing report attachments and saw that diffeent results were appearing from Allure to the Playwright reporter and the outcome of .last-run.json. This gave an excellent opporuntiy to if I were to continue further to diagnose what the tests are saying. Was it something that I was doing incorrectly or was it that the tests and Playwright were saying about the behaviour of the test. I also wanted to simulate how multiple different teams would work, some teams may use Playwright-report, .last-run.json, Allure Reports, Okhin reports, there own custom made reporting tool and many more. Therefore it was important to me that I wanted to capture that as although I have a personal preference towards a given approach, that personal preference is constantly evolving as I acquire knowledge from my own mistakes and how different scenarios challenge my own understanding, however, it it more important that I understand a team's approach and how I can assist them with their current approach and help them optimise their approach or support them to navigate twoards a similar, more impactful approach.

### Before we get started

Before you get started, use yarn if you have it installed via homebrew and run `yarn test:install`. This will add playwright and allure to the yarn package manager. If you do not have yarn, the next best option is to install node and install playwright and allure.


Once installed, you will need to create a .env file and enter the following `BASE_URL=https://practicetestautomation.com/practice-test-login/ USERNAME=student PASSWORD=Password123`. This will allow you to then run `yarn test:allure` which run all playwright tests in the browsers that are installed and then save all reports onto allure and launch an allure session. You can also access the playwright reporter along with the individual test result files that are produced in the test-results folder which allows for comparative analysis.

### How did I go about solving the problem

Using the practice test automation login site to act as a template to the solve problem I firstly went out to set my .env file to include the information you see. There is not setup or teardown of data, and the reason for this is because in this scenario it is not required. There is no need to query an API to create or teardown custom data (API calls can be expensive!) and creating and tearing down an object adds too much complexity and inefficiency to what is required. Due to the hard coded nature of the problem based upon the exercise, security is important considering that you are reading this from a repository, therefore a .env file is the most sensible approach. You might be wondering "but I see an empty user-fixtures.ts file that is doing nothing", you are correct and I have added this intetionnally because if this was an API call, this would go directly into user-fixtures.ts. 100% of the time if this is not being used then I would delete it, however I wanted to give a clear visual representation of my workings and how I would go about it if I were to assist a colleague understand the different approaches. I like to offer lots of different approahces so we can understand the problems we could encounter so we can get a lot of discussions about action plans with the entire team.

The env data is then organised by the config.ts file which organises the data more appropriately and provides an additional layer to abstract the data making it easier to use by the programmer who wants to extend functionality.

Each Page is abstracted into their own representative object which contains functionality only relevant to that page which keeps in bounds of the Single Responsibility Principle and allows for these pages to go into their dedicated page-fixtures fixture, along with axe-fixture (used for accessibility). This keeps the tests themsevles well organised and abstracted without intereferring logic that can be difficult to interpret.

As test files grows or if there exist API calls these will go into their respective directories. The tests are designed using `test.step()` and have network checks. This allows for each testing process to be clearly identified and modularised with network testing allowing to test for clearly defined behaviour. If errors appear and the network checks error, the surface area for inspection is reduced and be focussed on a single set of points rather than a whole array of different theories to suggest why a test failed.

Axe-core is used to check for accessibility testing. Though this covers around 60% of all accessibility checks, this allows an organisation to be transparent that there are automated accessibility tests being made, reports are safely stored in Allure and if axe-core does come back with errors then this can be addressed and forwarded by the team. This adds an extra layer of mandatory tests to ensure an accessible service is being conssitently and appropriately tested. Smoke tests would exist but as only a partial test is made of a system, smoke tests are not sufficient enough to warrant in this scenario.


### Final thoughts

I would improve a lot of things of course. I would have a chat to other teams, look at different repos, get code reviews, get everyones thought on what they think so I can learn and develop. I would also get engaged with TCoE and the MoT to look for modern practices or what other organisations and people are doing. One big thing I have noticed is that I would put my accessibility reporter into a dedicated a11y-utils.ts file and look at the axe-core documentation to see how I can extend it and make the file as flexible and maintainable as possible which will enable the programmer to incorproate with the axebuilder more easily and to freely specify its use case. Thank you for reviewing my code.



