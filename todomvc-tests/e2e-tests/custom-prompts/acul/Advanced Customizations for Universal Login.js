Feature('Advanced Customizations for Universal Login @login @smoke @critical @ui @S951a736d');

const { addAttachment } = require('@wdio/allure-reporter').default;

const longStep = async (I, description) => {
  I.say(description);
  await I.wait(0.712);
};

Scenario('Login with valid credentials @login @smoke @critical @ui @T99ba0e62', async ({ I }) => {
  await longStep(I, 'Step 1: Open login page (mocked)');
  await longStep(I, 'Step 2: Fill in username');
  await longStep(I, 'Step 3: Fill in password');
  await longStep(I, 'Step 4: Click login button');
  await longStep(I, 'Step 5: Check welcome message');

  await longStep(I, 'Step 6: Open user profile');
  await longStep(I, 'Step 7: Verify profile username');
  await longStep(I, 'Step 8: Open settings');
  await longStep(I, 'Step 9: Change theme');
  await longStep(I, 'Step 10: Save settings');

  await longStep(I, 'Step 11: Confirm settings saved');
  await longStep(I, 'Step 12: Navigate to dashboard');
  await longStep(I, 'Step 13: Check dashboard widgets');
  await longStep(I, 'Step 14: Open notifications');
  await longStep(I, 'Step 15: Check notifications list');

  await longStep(I, 'Step 16: Log out');
  await longStep(I, 'Step 17: Check login page again');
  await longStep(I, 'Step 18: Attach HTML snapshot');
  addAttachment('Fake Page HTML', '<html><body>Mocked page</body></html>', 'text/html');

  await longStep(I, 'Step 19: Attach screenshot (mocked)');
  addAttachment('Screenshot', Buffer.from('fakeimage'), 'image/png');

  await longStep(I, 'Step 20: Final verification');
  await longStep(I, 'Test finished successfully');
});

Scenario('Failing test to show stacktrace @login @regression @critical @T76ef3c9d', async ({ I }) => {
  for (let i = 1; i <= 20; i++) {
    await longStep(I, `Step ${i}: mocked action`);
  }

  addAttachment('Error Screenshot', Buffer.from('fakeimage'), 'image/png');
});
