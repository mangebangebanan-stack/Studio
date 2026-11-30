import { Loader2 } from 'lucide-react'

export default function FullScreenLoader() {
  return (
    <div className="flex h-full items-center justify-center">
      <Loader2 className="size-6 animate-spin text-stone-400" />
    </div>
  )
}
