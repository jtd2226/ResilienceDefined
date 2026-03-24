export const Timer = {
  Interval(callback: () => void, duration: number) {
    const state: {
      id?: number;
      start?: number;
    } = {};

    function observe(now: number) {
      state.start ??= now;
      const elapsed = now - state.start;

      if (elapsed >= duration) {
        state.start = now;
        callback();
      }

      state.id = requestAnimationFrame(observe);
    }

    function stop() {
      delete state.start;
      if (state.id) cancelAnimationFrame(state.id);
    }

    function start() {
      stop();
      state.id = requestAnimationFrame(observe);
    }

    return {
      start,
      stop,
    };
  },
};

export default Timer;
