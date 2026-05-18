# MCP Client Example

Pseudo-flow for another Agent:

```ts
const selected = await callTool('suggest_progress_bar_by_prompt', {
  prompt: 'Create a neon upload progress indicator for an AI tool.'
});

const source = await callTool('get_progress_bar_source', {
  id: selected.id,
  target: 'react'
});

const audit = await callTool('audit_progress_bar_accessibility', {
  source
});
```

Return the source plus the audit notes to the user.
