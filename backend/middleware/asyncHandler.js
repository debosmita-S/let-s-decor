/**
 * Wraps an async route handler so that any rejected promise or thrown error
 * is automatically forwarded to Express's next(error) — eliminating
 * repetitive try/catch blocks in every controller.
 */
const asyncHandler = (fn) => (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);

export default asyncHandler;
