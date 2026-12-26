import { useEffect, useState } from "react";

/** Runs `load` once on mount. `load` must be a stable, module-level function. */
export function useAsync(load) {
  const [state, setState] = useState({ status: "loading", data: null });

  useEffect(() => {
    let active = true;
    load().then(
      (data) => active && setState({ status: "ready", data }),
      () => active && setState({ status: "error", data: null }),
    );
    return () => {
      active = false;
    };
  }, [load]);

  return state;
}
