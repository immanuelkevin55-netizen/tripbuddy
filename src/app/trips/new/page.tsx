import { currentProfile, requireUser } from '@/lib/auth'
import { TopBar } from '@/components/brand'
import { Card, PageHeader } from '@/components/ui'
import { CreateTripWizard } from '@/components/wizard'
import { createTripAction } from '@/app/actions'

export default async function NewTrip() {
  await requireUser('/trips/new')
  return (
    <>
      <TopBar profile={await currentProfile()} />
      <main className="mx-auto max-w-2xl px-5 py-10">
        <PageHeader title="Start a trip" lead="Four short steps. You become the organiser; everything can be changed later." />
        <Card><CreateTripWizard action={createTripAction} /></Card>
      </main>
    </>
  )
}
