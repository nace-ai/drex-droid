# Evidence: one real call from inside Droid

14 Dec 2026. `droid exec` (`@factory/cli`) with this plugin installed from its marketplace
(`droid plugin install drex@drex-droid`), against `drex-latest` on `console.nace.ai`.

The model loaded the tool (`MCP drex:drex_decide`, listed as `drex__drex_decide`) and called it:

```js
const r = await tools.mcp.drex.drex_decide({
  state: "Customer email: my card was charged twice for order 8812 and I need the duplicate refunded today.",
  questions: {
    refund: { type: "noul", instructions: "Is the customer asking for a refund?" },
    team: { type: "choice", instructions: "Which team should handle it?", criteria: { billing: "billing", tech: "tech", sales: "sales" } }
  }
});
text(typeof r === "string" ? r : JSON.stringify(r, null, 2));
```

The tool returned:

```
refund: noul 0.974 | team: choice billing (0.982)
{"model":"drex-max-v2","answers":{"refund":{"type":"noul","noul":0.9737823678089854,"confidence":0.9737823678089854},"team":{"type":"choice","choice":"billing","confidence":0.9818409692978486,"probabilities":{"billing":0.9878939795318991,"tech":0.008706471714508451,"sales":0.003399548753592524}}},"usage":{"input_tokens":142,"output_tokens":149},"evaluation_time_ms":233.8,"request_id":"req_a411794b0e4ae6cdcb06ac31865bc57e"}
```
