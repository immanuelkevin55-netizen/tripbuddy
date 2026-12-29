import { currentProfile, requireUser } from '@/lib/auth'
import { isDemoMode } from '@/lib/db'
import { integrationStatus } from '@/lib/integrations/channels'
import { TopBar } from '@/components/brand'
import { Badge, Card, CardTitle, Field, PageHeader } from '@/components/ui'
import { Submit } from '@/components/client'
import { updateProfileAction } from '@/app/actions'

export default async function Settings() {
  await requireUser('/settings')
  const p = (await currentProfile())!
  const st = integrationStatus()
  const rows: [string, boolean, string, string][] = [
    ['Database & sign-in (Supabase)', st.supabase, 'Connected', 'Demo mode: embedded database, passwordless sample sign-in'],
    ['AI assistant (Claude API)', st.ai, 'Connected', 'Offline assistant: rule-based answers from trip data'],
    ['Email (Resend)', st.email, 'Connected', 'Not configured: reminders are in-app only'],
    ['WhatsApp Business API', st.whatsapp, 'Connected', 'Not configured: share links open WhatsApp for you to send'],
    ['Payments (Razorpay)', st.payments, 'Keys present', 'Not configured: manual proof and organiser verification'],
    ['Maps (Google Maps)', st.maps, 'Key present', 'Not configured: plain map search links, no live travel times'],
  ]
  return (
    <>
      <TopBar profile={p} />
      <main className="mx-auto max-w-3xl space-y-6 px-5 py-10">
        <PageHeader title="Profile & settings" />
        <Card>
          <CardTitle>Your details</CardTitle>
          <form action={updateProfileAction} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name"><input className="input" name="full_name" defaultValue={p.full_name} required /></Field>
              <Field label="Phone" hint="Shown to trip members in the contact list"><input className="input" name="phone" defaultValue={p.phone ?? ''} /></Field>
            </div>
            <fieldset>
              <legend className="label">Reminders</legend>
              <div className="space-y-2 text-sm">
                <label className="flex items-center gap-2"><input type="checkbox" checked readOnly className="h-4 w-4 accent-[var(--accent)]" />In-app notifications (always on)</label>
                <label className="flex items-center gap-2"><input type="checkbox" name="email" defaultChecked={!!p.notification_prefs.email} className="h-4 w-4 accent-[var(--accent)]" />Email{p.email ? ` to ${p.email}` : ''}</label>
                <label className="flex items-center gap-2"><input type="checkbox" name="whatsapp" defaultChecked={!!p.notification_prefs.whatsapp} className="h-4 w-4 accent-[var(--accent)]" />WhatsApp to my phone number</label>
              </div>
            </fieldset>
            <Submit>Save</Submit>
          </form>
        </Card>
        <Card>
          <CardTitle hint="Set in environment variables by whoever runs this app. Anything not connected falls back to a manual workflow and is labelled as such.">Integrations</CardTitle>
          <ul className="divide-y divide-line/70 text-sm">
            {rows.map(([name, ok, yes, no]) => (
              <li key={name} className="flex flex-wrap items-center justify-between gap-2 py-3"><span className="font-medium">{name}</span><span className="flex items-center gap-2 text-muted">{ok ? yes : no}<Badge tone={ok ? 'good' : 'muted'}>{ok ? 'On' : 'Off'}</Badge></span></li>
            ))}
          </ul>
          {isDemoMode() && <p className="mt-3 text-sm text-muted">To reset the demo data, stop the app and run <code className="rounded bg-wash px-1.5 py-0.5">npm run demo:reset</code>.</p>}
        </Card>
      </main>
    </>
  )
}
