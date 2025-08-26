const { linkTest } = require('@testomatio/reporter');

Feature('My Link Test');

Scenario('my-link-test', async ({ TodosPage }) => {

  linkTest('@T9e5894ce', '@T172f0d2d', '@Tdcd3fe24');

  const wait = ms => new Promise(res => setTimeout(res, ms));

  console.log('Navigated to Todos page (mocked)');
  await wait(1000);

  console.log('Entered todo: Initial Todo (mocked)');
  await wait(1000);

  console.log('Edited todo #1 to: boom (mocked)');
  await wait(1000);

  console.log('Checked todo #1 equals: boom (mocked)');
  await wait(1000);

  for (let i = 5; i <= 20; i++) {
    console.log(`Step ${i} (mocked)`);
    await wait(700);
  }

});
