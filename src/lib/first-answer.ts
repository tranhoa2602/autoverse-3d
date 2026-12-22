/**
 * Asks the models in order. The next one starts when the previous fails or stays silent for `waitMs`,
 * without giving up on the slow one; the first answer wins and the rest are cancelled. Null if none answers.
 */
export function firstAnswer<T>(
  models: string[],
  ask: (model: string, signal: AbortSignal) => Promise<T>,
  { waitMs, deadlineMs }: { waitMs: number; deadlineMs: number }
): Promise<T | null> {
  return new Promise((resolve) => {
    const stop = new AbortController();
    let next = 0;
    let running = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const finish = (answer: T | null) => {
      clearTimeout(timer);
      clearTimeout(deadline);
      stop.abort();
      resolve(answer);
    };
    const start = () => {
      clearTimeout(timer);
      if (stop.signal.aborted) return;
      if (next === models.length) {
        if (running === 0) finish(null);
        return;
      }
      running++;
      timer = setTimeout(start, waitMs);
      ask(models[next++], stop.signal).then(finish, () => {
        running--;
        start();
      });
    };
    const deadline = setTimeout(() => finish(null), deadlineMs);
    start();
  });
}
