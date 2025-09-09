const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {

    
    setupNodeEvents(on, config) {
      // implement node event listeners here
      
    },
  retries: {
    // Configure retry attempts for `cypress run`
    // Default is 0
    runMode: 2,
    // Configure retry attempts for `cypress open`
    // Default is 0
    openMode: 0,
  },
    projectId: "bevpqk",
    video: false,
    reporter: 'mochawesome',
    reporterOptions: {
      reportDir: 'cypress/results',
      overwrite: false,
      html: true,
      json: true,
      timestamp: "mmddyyyy_HHMMss"
    },
  },
});
