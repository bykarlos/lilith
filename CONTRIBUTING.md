# Contributing to Lilith Community

Start with a small change you can demonstrate. Spanish and English are both welcome.

1. Fork the repository, use Node 24.22.3 or later in the 24.x line and run `npm ci --ignore-scripts`.
2. Run `npm test`. The deliberately broken cart in `examples/first-task` is separate from this suite.
3. Start a disposable profile. Use `LILITH_COMMUNITY_HOME` to point the launcher at a new, empty directory. Never share the local startup URL.
4. In your pull request describe the problem, how you tested, and what someone should see. For UI changes, attach a screenshot from a throwaway profile with fictional data.

## Where things live

| Path | Purpose |
| --- | --- |
| `scripts/start.mjs` | Local profile, starter workspace and launch |
| `perfil/cordis.patch.yml` | Cloud destination, default model and DSH feature settings |
| `perfil/client.js` | Onboarding, language and workspace interactions |
| `scripts/eclipse.css` | Eclipse layout and motion |
| `scripts/eclipse.mjs` | Embeds the local illustration when preparing the profile |
| `examples/first-task` | Tiny offline debugging exercise |

## A useful first contribution

Try the onboarding on a clean profile and note the first step that needed an explanation. Suggest the exact copy you'd put there. Include your OS, language and screen size.

Please don't submit private projects, credentials, traces containing prompts, or changes that switch the cloud destination silently. Keep third-party attribution intact.
