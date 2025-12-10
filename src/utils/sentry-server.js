import * as Sentry from '@sentry/node';

const requestFields = ['url', 'params', 'query', 'headers'];

const logError = (error, req = {}) => Sentry.withScope(scope => {
  scope.setTag('ssr', true);
  Object.keys(req)
    .filter(key => requestFields.includes(key))
    .forEach(key => scope.setExtra(key, req[key]));
  return Sentry.captureException(error);
});

export default { logError };
