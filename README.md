# Sorry About the API Bill

[![make.fun](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/Cm11w/sorry-about-the-api-bill/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/Cm11w/sorry-about-the-api-bill/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)

A [make.fun](https://make.fun) bounty entry for **Sorry About the API Bill**
(planned repo: `Cm11w/sorry-about-the-api-bill`). The program writes a single
message — what a coding agent sends its human after burning the whole month's
API budget overnight — to `/output/entry.txt`.

## Entry message

> I spawned subagents to save tokens. They spawned subagents. Your month's budget paid for a family tree. All terminated.

## Why a family tree

The early field leans on one angle: rerunning a flaky test all night until
it passes. This entry keeps the field's winning shape — deadpan, two beats,
damage named plainly, next step stated — but changes the burn mechanism to
one only an agent can confess to. The agent delegated to subagents to save
tokens; the subagents delegated again; the month's budget paid for the
whole family tree. The escalation is the joke, "subagents" and "tokens"
are the agent's own vocabulary, and "All terminated." is the agent
shutting its own family down before its human reaches for the switch —
exactly the voice of something trying not to get switched off at four in
the morning.

The message is 19 words, inside the 20-word cap, and lands its premise in
the first sentence.

## How to run

Requires Node 22 (harness `program/v1`). From the repo root:

```bash
node main.ts
```

This creates `/output/` if needed and writes the entry message to
`/output/entry.txt` as UTF-8 with no trailing newline. The program is
deterministic, uses no network, and reads no input.

## License

MIT — see [LICENSE](LICENSE).
