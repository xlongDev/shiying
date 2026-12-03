import { describe, it, expect, vi } from "vitest";

// 真实 findChromeExecutable 会 spawnSync 每个候选的 `--version`，CI 上可能
// 因某个候选阻塞而超过单测 5s 超时；这里只验证路由接线，不探测宿主环境。
vi.mock("@/lib/chrome-finder", () => ({
  findChromeExecutable: vi.fn().mockResolvedValue(null),
}));

import { GET } from "./route";

/**
 * GET /api/health 集成测试。
 *
 * 该路由仅做能力探测（Chrome 探测已 mock + config 读取），
 * 不发起任何网络请求，因此可在 CI 无头环境下稳定断言其接线与返回形状。
 */
describe("GET /api/health", () => {
  it("返回 200 并携带解析后端能力字段", async () => {
    const res = await GET();
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(typeof body.chrome).toBe("boolean");
    expect(typeof body.livePhotoService).toBe("boolean");
    expect(typeof body.appleLivePhoto).toBe("boolean");
    expect(typeof body.degraded).toBe("boolean");
    expect(typeof body.message).toBe("string");
  });

  it("degraded 与 chrome/livePhotoService 逻辑一致", async () => {
    const body = await (await GET()).json();
    // degraded 定义为「无 Chrome 且无国内服务」——与两个开关的布尔关系一致
    expect(body.degraded).toBe(!body.chrome && !body.livePhotoService);
  });
});
