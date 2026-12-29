import Link from 'next/link'
import { Plus } from 'lucide-react'
import { currentProfile, requireUser } from '@/lib/auth'
import { asUser } from '@/lib/db'
import { myTrips } from '@/server/trips'
import { TopBar } from '@/components/brand'
import { Scenery } from '@/components/scenery'
import { Badge, Empty, LinkButton, PageHeader } from '@/components/ui'
import { MEMBER_STATUS, STAGES } from '@/lib/domain/constants'
import { fmtRange } from '@/lib/time'
import { inr } from '@/lib/domain/money'

export default async function Trips() {
  const uid = await requireUser('/trips')
  const [profile, trips] = [await currentProfile(), await asUser(uid, (q) => myTrips(q, uid))]
  return (
    <>
      <TopBar profile={profile} />
      <main className="mx-auto max-w-[1100px] px-5 py-10">
        <PageHeader title="Your trips" lead="Everything you are organising or have been invited to." action={<LinkButton href="/trips/new"><Plus className="h-4 w-4" />New trip</LinkButton>} />
        {trips.length === 0 ? (
          <Empty title="No trips yet">Start one, or open an invitation link someone sent you.</Empty>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2">
            {trips.map((t: any) => (
              <Link key={t.id} href={`/t/${t.id}`} data-theme={t.theme} className="group overflow-hidden rounded-[var(--radius-card)] border border-line/80 bg-card shadow-[var(--shadow-card)] transition hover:-translate-y-0.5">
                <div className="relative h-32"><Scenery theme={t.theme} className="absolute inset-0 h-full w-full" />
                  <div className="absolute left-4 top-4 flex gap-2">{t.is_sample && <Badge tone="warn">Sample data</Badge>}{t.closed_at && <Badge>Archived</Badge>}</div>
                </div>
                <div className="p-5">
                  <h2 className="text-xl leading-snug">{t.name}</h2>
                  <p className="mt-1 text-sm text-muted">{t.destination ?? 'Destination to be decided'} · {fmtRange(t.start_date, t.end_date)}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                    <Badge tone="accent">{STAGES.find((s) => s.key === t.stage)?.label}</Badge>
                    <Badge tone={t.my_role === 'organiser' ? 'info' : MEMBER_STATUS[t.my_status]?.tone}>{t.my_role === 'organiser' ? 'You organise' : MEMBER_STATUS[t.my_status]?.label}</Badge>
                    <span className="ml-auto text-muted">{t.confirmed} confirmed · {inr(t.budget_per_person)} pp</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </>
  )
}
