import { NextResponse } from 'next/server';
import { dummyProducts } from '@/lib/dummy-data';

export async function GET() {
  // In a real app, you would fetch this from a database.
  // We can add a small delay to simulate network latency.
  await new Promise(resolve => setTimeout(resolve, 500));

  return NextResponse.json(dummyProducts);
}
