const ENV = process.env.NODE_ENV || 'development';

export const __DEV__ = ENV !== 'production';

// The build replaces `process.env.NODE_ENV` alone, and a page may have no `process`, or one without `env`
if (__DEV__ && typeof window !== 'undefined' && !globalThis.process?.env?.JEST_WORKER_ID) {
  console.info(
    '[@react-hive/honey-hooks]: You are running in development mode. ' +
      'This build is not optimized for production and may include extra checks or logs.',
  );
}
