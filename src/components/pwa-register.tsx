"use client";

import * as React from "react";

// 注册离线外壳。仅生产环境启用，避免开发时缓存住旧 JS。
export function PwaRegister() {
  React.useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    void navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, []);

  return null;
}
