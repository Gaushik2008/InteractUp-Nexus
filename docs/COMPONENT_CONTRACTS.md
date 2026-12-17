# Component contracts
- `Layout` — exports `NAV`; renders `<Outlet/>`. Changes: Lead only.
- `PageHeader({eyebrow,title,children})` — top of every page.
- `Stub({eyebrow,title,owner})` — temporary; must be replaced, never left in final.
- Data modules export typed arrays; pages may not hard-code copy that exists in `src/data`.
- New shared component: propose here before building.
