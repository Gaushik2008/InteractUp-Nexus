# Component Contracts

Shared components in `src/components/ui.tsx`. Changing a prop is a breaking change: update all callers in the same PR.

| Component | Props | Contract |
|---|---|---|
| `Button` | `variant: primary \| ghost \| wa`, one of `to` (internal), `href` (external, opens new tab with `noopener`), or `onClick`; `type`, `disabled` | Never use `href="#x"`: HashRouter owns the hash. Use `to="/route#id"` or scroll in `onClick`. |
| `Section` | `id?`, `tone: base \| alt`, `className?` | Applies vertical rhythm and the 1180px container. |
| `Head` | `eyebrow?`, `title`, `children?` (lede), `center?` | One per section. Page-level `h1` is written inline per page. |
| `Card` | `className?` | Content container with hover lift. |
| `Badge` | `tone: mint \| amber \| mute` | Status labels (Archive, Claim). |
| `Callout` | `title?` | `role=note`; used for disclaimers and prototype notices. |
| `Ticks` | `items: string[]` | Check-list. |
| `Tabs` | `tabs: {id,label,content}[]`, `label` | WAI-ARIA tablist with arrow-key support. |
| `Faq` | `items: {q,a}[]` | Native accordions. |
| `Field` + `inputCls` | label wrapper + shared input classes | Always wrap inputs for an accessible name. |

Data contracts: `Initiative`, `Status`, `Category` in `src/data/content.ts`. New copy goes there, with a status noted in CONTENT_INVENTORY.md.

Rules: external links come only from `LINKS`; WhatsApp handoffs only through `waLink()`; claims from the organisation are labelled as claims; dated content is badged "Archive".
