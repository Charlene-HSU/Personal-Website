## What it does

- Answers `/ask`, direct messages, mentions and replies; `/reset` clears a channel's conversation.
- Only allowlisted users can use it. Each channel keeps one conversation and handles requests in order.
- The back end may call only the configured MCP tools; built-in tools are turned off.

## Status

The code and offline tests are done. Live Discord use and deployment to my Arch host have not passed acceptance yet.
