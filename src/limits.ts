/** Limits shared by the Worker and its tests. The Worker's entry module may only export handlers. */
export const MAX_PAYLOAD_BYTES = 200_000;
export const MAX_MESSAGES_PER_KEY = 100;
export const EXPIRY_MS = 14 * 24 * 60 * 60 * 1000;
/** Sign-in locks after this many wrong passwords within the window. */
export const SIGN_IN_MAX_FAILURES = 10;
export const SIGN_IN_WINDOW_MS = 15 * 60 * 1000;
/** wait returns "timeout" after this long by default: under the 60 s some clients allow a tool call. */
export const DEFAULT_WAIT_SECONDS = 50;
/** The longest held-open wait. Abandoned waits keep the Durable Object awake until they time out, so keep this short. */
export const MAX_WAIT_SECONDS = 600;
/** A wait as an MCP task holds nothing open, so it can be long. Claude's cloud sessions track a task for seven days. */
export const DEFAULT_TASK_SECONDS = 24 * 60 * 60;
export const MAX_TASK_SECONDS = 7 * 24 * 60 * 60;
/** A task is kept this long after the latest time it could end, so a client that was away can collect the result. */
export const TASK_KEEP_MS = 24 * 60 * 60 * 1000;
/** How often clients are asked to check on a task. */
export const TASK_POLL_MS = 10_000;
