// import { defineConfig } from "cypress";

// export default defineConfig({
//   e2e: {
//     baseUrl: "https://www.codechef.com/", // change this
//     specPattern: "cypress/e2e/**/*.cy.js",
//     supportFile: false
//   }
// });
const { defineConfig } = require("cypress");

module.exports = defineConfig({

  reporter: "cypress-mochawesome-reporter",

  reporterOptions: {
    reportDir: "cypress/reports",
    reportPageTitle: "Test Report",
    overwrite: true,
    html: true,
    json: true,
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: true,
    charts: true
  },

  e2e: {

    baseUrl: "https://www.codechef.com/",
    specPattern: "cypress/e2e/**/*.cy.js",

    screenshotOnRunFailure: true,

    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);

      on("task", {
        log(message) {
          console.log(message)
          return null
        }
      })

    }
  },

});



// const { defineConfig } = require("cypress");  code by chat gpt to add files in html

// module.exports = defineConfig({

//   reporter: 'cypress-mochawesome-reporter',

//   reporterOptions: {
//     reportDir: 'cypress/reports',
//     overwrite: false,
//     html: true,
//     json: true,
//     embeddedScreenshots: true,
//     inlineAssets: true,
//     saveAllAttempts: false
//   },

//   screenshotOnRunFailure: true,

//   e2e: {
//     setupNodeEvents(on, config) {
//       require('cypress-mochawesome-reporter/plugin')(on);
//       return config;
//     },
//   },
// });


