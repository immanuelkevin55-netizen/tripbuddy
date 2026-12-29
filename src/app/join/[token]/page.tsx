import { currentProfile } from '@/lib/auth'
import { asSystem } from '@/lib/db'
import { Logo } from '@/components/brand'
import { Scenery } from '@/components/scenery'
import { Badge, Card, LinkButton, Notice } from '@/components/ui'
import { Submit } from '@/components/client'
import { TRIP_TYPES } from '@/lib/domain/constants'
import { fmtRange, fmtDate } from '@/lib/time'
import { inr } from '@/lib/domain/money'
import { joinAction } from '@/app/actions'

export default async function Join({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  const profile = await currentProfile()
  // Public preview: a SECURITY DEFINER function returns only the headline details for a valid token.
  const [row] = await asSystem((q) => q<{ p: any }>(`select invitation_preview($1) as p`, [token]))
  const p = row?.p
  const member = p && profile ? (await asSystem((q) => q(`select 1 from trip_members where trip_id = $1 and user_id = $2`, [p.trip_id, profile.id]))).length > 0 : false
  return (
    <main className="mx-auto max-w-lg px-5 py-10" data-theme={p?.theme ?? 'neutral'}>
      <Logo />
      {!p ? (
        <Card className="mt-10"><h1 className="text-2xl">This invitation is not valid</h1><p className="mt-2 text-muted">The link may have been revoked. Ask the organiser for a new one.</p></Card>
      ) : (
        <Card className="mt-8 overflow-hidden p-0 sm:p-0">
          <div className="relative h-36"><Scenery theme={p.theme} className="absolute inset-0 h-full w-full" /></div>
          <div className="p-6">
            <div className="flex flex-wrap gap-2">{p.is_sample && <Badge tone="warn">Sample data</Badge>}<Badge tone="accent">{TRIP_TYPES[p.trip_type] ?? 'Trip'}</Badge></div>
            <p className="mt-4 text-sm text-muted">{p.organiser} invited {p.invited_name ?? 'you'} to</p>
            <h1 className="mt-1 text-3xl leading-tight">{p.name}</h1>
            <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
              <div><dt className="text-xs uppercase tracking-wide text-muted">Where</dt><dd className="font-medium">{p.destination ?? 'To be decided together'}</dd></div>
              <div><dt className="text-xs uppercase tracking-wide text-muted">When</dt><dd className="font-medium">{p.start_date ? fmtRange(p.start_date, p.end_date) : `${p.duration_days} days, dates to be voted`}</dd></div>
              <div><dt className="text-xs uppercase tracking-wide text-muted">From</dt><dd className="font-medium">{p.start_city}</dd></div>
              <div><dt className="text-xs uppercase tracking-wide text-muted">Rough budget</dt><dd className="font-medium">{inr(p.budget_per_person)} per person</dd></div>
            </dl>
            {p.rsvp_deadline && <p className="mt-4 text-sm text-muted">Please respond by {fmtDate(p.rsvp_deadline)}.</p>}
            <Notice tone="info" className="mt-5">Joining does not commit you to anything. You choose “in”, “maybe” or “out” on the next screen, and you only confirm after seeing the final details and cancellation terms.</Notice>
            <div className="mt-6">
              {p.closed ? <p className="text-muted">This trip is closed.</p>
                : member ? <LinkButton href={`/t/${p.trip_id}`} size="lg" className="w-full">You are already on this trip — open it</LinkButton>
                : profile ? <form action={joinAction}><input type="hidden" name="token" value={token} /><Submit size="lg" className="w-full">Join as {profile.full_name}</Submit></form>
                : <LinkButton href={`/login?next=/join/${token}`} size="lg" className="w-full">Sign in to join</LinkButton>}
            </div>
          </div>
        </Card>
      )}
    </main>
  )
}
