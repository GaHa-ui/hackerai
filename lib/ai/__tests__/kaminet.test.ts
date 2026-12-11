import { isKaminetConfigured, isKaminetModel, KAMINET_BASE_URL, KAMINET_MODEL_ID, KAMINET_MODEL_KEY } from "../kaminet";

describe("Kaminet provider configuration", () => {
  const originalKey = process.env.KAMINET_API_KEY;
  afterEach(() => {
    if (originalKey === undefined) delete process.env.KAMINET_API_KEY;
    else process.env.KAMINET_API_KEY = originalKey;
  });

  it("uses the OpenAI-compatible Kaminet endpoint and selected MiniMax model", () => {
    expect(KAMINET_BASE_URL).toBe("https://ai.kaminet.xyz/kaminet/v1");
    expect(KAMINET_MODEL_ID).toBe("minimax-m3-1-flash");
    expect(KAMINET_MODEL_KEY).toBe("model-kaminet-minimax-m31");
  });

  it("recognizes both the internal model key and upstream model ID", () => {
    expect(isKaminetModel(KAMINET_MODEL_KEY)).toBe(true);
    expect(isKaminetModel(KAMINET_MODEL_ID)).toBe(true);
    expect(isKaminetModel("some-other-model")).toBe(false);
    expect(isKaminetModel(undefined)).toBe(false);
  });

  it("reports whether a server-side API key is configured", () => {
    delete process.env.KAMINET_API_KEY;
    expect(isKaminetConfigured()).toBe(false);
    process.env.KAMINET_API_KEY = "test-key";
    expect(isKaminetConfigured()).toBe(true);
    process.env.KAMINET_API_KEY = "   ";
    expect(isKaminetConfigured()).toBe(false);
  });
});
