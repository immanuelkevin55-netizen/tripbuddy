import type { Metadata, Viewport } from 'next'
import { cookies } from 'next/headers'
import './globals.css'
import { Flash } from '@/components/client'

export const metadata: Metadata = { title: 'Trip Buddy — Your Trip. Your People. One Smart Buddy.', description: 'Plan, fund, run and remember a group trip in one place.' }
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#f6f4ef' }

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  let flash = null
  try { const raw = (await cookies()).get('tb_flash')?.value; flash = raw ? JSON.parse(raw) : null } catch { /* ignore a malformed cookie */ }
  return (
    <html lang="en">
      <body className="min-h-dvh">
        {children}
        <Flash flash={flash} />
      </body>
    </html>
  )
}
