# Drex for Factory Droid

A [Factory Droid](https://factory.ai) plugin that adds `drex_decide`, a tool the model calls to get calibrated
decisions from Drex: a yes/no probability, a pick from options, or a score on a scale.

[Drex](https://nace.ai) is Nace's decision model. It is a top-3 decision model in the world right now ([Artificial Analysis](https://x.com/ArtificialAnlys/status/2132500597731676480)).

## Install

This repository is its own plugin marketplace:

```bash
droid plugin marketplace add nace-ai/drex-droid
droid plugin install drex@drex-droid --scope user
```

Export your key in the shell that starts Droid. Get a key by signing in at https://console.nace.ai/dashboard and creating one under **API Keys**. New accounts get $5 of credit.

```bash
export DREX_API_KEY=nace_sk_...
droid mcp list        # drex: connected, 1 tool
```

Then ask for a judgement call, for example: *"Use drex_decide: is this stack trace a regression or a flaky test?"*
Droid lists the tool as `drex__drex_decide`. [`docs/evidence.md`](docs/evidence.md) has one real call from inside
Droid.

## The tool

`drex_decide` takes a `state` (the situation, sent in full) and one or more `questions`, keyed by ids you choose:

| Type | Question | Answer |
|---|---|---|
| `noul` | `{"type":"noul","instructions":"Is this urgent?"}` | the probability of yes |
| `choice` | `{"type":"choice","instructions":"Which team?","criteria":{"billing":"...","tech":"..."}}` | the option, with per-option probabilities |
| `score` | `{"type":"score","instructions":"How severe?","criteria":["low","medium","high"]}` | a score on the scale, lowest level first |

The result is a one-line summary, then Drex's full response as JSON:

```
is_urgent: noul 0.989 | route: choice billing (0.980) | severity: score 2.22 (high)
{"model":"drex-max-v2","answers":{...},"usage":{...},"request_id":"req_..."}
```

Errors (a bad input, a missing or rejected key, rate limits after two retries) come back as an error result, so the
agent keeps going. The shared contract is [`SPEC.md`](https://github.com/nace-ai/drex-agent-tools/blob/main/SPEC.md)
in `nace-ai/drex-agent-tools`; `test/` replays its fixtures.

## Configuration

| Variable | Default | |
|---|---|---|
| `DREX_API_KEY` | (required) | your Nace API key |
| `DREX_MODEL` | `drex-latest` | the model when the call names none |
| `DREX_BASE_URL` | `https://console.nace.ai` | the API host |


## What it sends

Each call is one `POST https://console.nace.ai/v1/systemone` with your key, the `state` and the `questions`, and
nothing else from your session. It names itself with `X-Nace-Client: drex-droid/<version>`, so its usage shows up as
its own channel.

## Limits

- Requires Node.js 20.3 or later on the `PATH` Droid starts the server with.
- The model decides when to call `drex_decide`; nothing calls it automatically.

## Development

```bash
npm test                                         # no dependencies to install
droid plugin marketplace add ./                  # use this checkout in Droid
droid plugin install drex@drex-droid --scope user
```

## Support

For questions or support, reach out in the Nace Discord: https://discord.com/invite/nace-ai

X: https://x.com/NaceAI

LinkedIn: https://www.linkedin.com/company/nace-ai/

## License

Apache-2.0
