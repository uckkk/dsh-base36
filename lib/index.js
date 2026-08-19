import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "Base36 编码";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "base36_encode",
    description: "把非负整数编码为 Base36。",
    parameters: {"n":{"type":"integer","required":true,"description":"非负整数"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: (a.n >>> 0).toString(36) }))(args),
  }));
  ctx.tools.register(defineTool({
    name: "base36_decode",
    description: "把 Base36 解码为整数。",
    parameters: {"s":{"type":"string","required":true,"description":"Base36 字符串"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: parseInt(String(a.s), 36) }))(args),
  }));
}

export { apply, inject, name };
