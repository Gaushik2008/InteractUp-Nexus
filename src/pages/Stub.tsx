import PageHeader from '../components/PageHeader'
// Honest placeholder: page is mapped in docs/CONTENT_INVENTORY.md but NOT yet implemented.
export default function Stub({ eyebrow, title, owner }: { eyebrow: string; title: string; owner: string }) {
  return (<><PageHeader eyebrow={eyebrow} title={title}>This page is planned and mapped, but not implemented yet.</PageHeader>
    <section className="section"><div className="container-page"><p className="card text-sm text-slate-400">Status: NOT IMPLEMENTED · Owner: {owner}. See docs/CONTENT_INVENTORY.md for the content to be placed here.</p></div></section></>)
}
