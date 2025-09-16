const { logger, log } = require('@testomatio/reporter');

// console messages are added to report by default when import "logger" from reporter
// but to prevent unsused variable warning, you can call next code:
logger;

Feature('Logger @Sebd746ef');

Scenario('Intercept console logs @Tecfe59c6', async () => {
  console.warn('This is warning message');
});

Scenario('Add own log message @Tf58cbc20', async () => {
  const someObject = {
    name: 'John',
    surname: 'Doe',
    age: 30,
  };
  log('This is log message', someObject);
});
