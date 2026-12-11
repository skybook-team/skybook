import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json(
    { error: 'SkyBookFare is offline' },
    { status: 410 },
  )
}
