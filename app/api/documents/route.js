import { NextResponse } from 'next/server'

let documents = []

export async function GET() {
  return NextResponse.json(documents)
}

export async function POST(request) {
  try {
    const data = await request.json()
    const newDoc = {
      id: Date.now().toString(),
      ...data,
      createdAt: new Date().toISOString(),
    }
    documents.push(newDoc)
    return NextResponse.json(newDoc, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create document' }, { status: 500 })
  }
}