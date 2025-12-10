import * as Sentry from '@sentry/browser';

const logError = (error, errorInfo = {}) => Sentry.withScope(scope => {
  scope.setTag('ssr', false);
  Object.keys(errorInfo)
    .forEach(key => scope.setExtra(key, errorInfo[key]));
  const eventId = Sentry.captureException(error)
  Sentry.showReportDialog({ eventId });
  return eventId;
});

export { logError };
