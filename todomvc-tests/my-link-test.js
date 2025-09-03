const { linkTest } = require('@testomatio/reporter');

Feature('My Link Test');

Scenario('my-link-test', async ({ TodosPage }) => {

  linkTest('@Td9405a96', '@T6702cc41');

  console.log('Navigated to Todos page (mocked)');
  console.log('Entered todo: Initial Todo (mocked)');
  console.log('Edited todo #1 to: boom (mocked)');
  console.log('Checked todo #1 equals: boom (mocked)');

  for (let i = 5; i <= 20; i++) {
    console.log(`Step ${i} (mocked)`);
  }
});
