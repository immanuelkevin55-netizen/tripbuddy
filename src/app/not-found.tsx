import { Logo } from '@/components/brand'
import { LinkButton } from '@/components/ui'
export default function NotFound() {
  return (
    <main className="mx-auto max-w-md px-5 py-20 text-center">
      <div className="flex justify-center"><Logo /></div>
      <h1 className="mt-10 text-3xl">We can’t find that</h1>
      <p className="mt-2 text-muted">The page does not exist, or you are not a member of that trip. If you were invited, open your invitation link again.</p>
      <LinkButton href="/trips" className="mt-6">My trips</LinkButton>
    </main>
  )
}
