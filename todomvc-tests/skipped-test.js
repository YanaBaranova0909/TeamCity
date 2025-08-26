const { linkTest } = require('@testomatio/reporter');

Feature('Skipped LinkTest Example');

Scenario('Skipped LinkTest Example @skipped', async ({ I }) => {
  linkTest('0307d617', '6aa4638b');
  I.say('Importing test into Testomat'); 
});
