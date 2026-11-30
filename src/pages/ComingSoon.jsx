import PageHeader from '../components/PageHeader'

export default function ComingSoon({ title }) {
  return (
    <>
      <PageHeader title={title} />
      <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center text-sm text-stone-500">
        Built in a later step.
      </div>
    </>
  )
}
