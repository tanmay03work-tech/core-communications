import {NextResponse} from 'next/server';
import {hasAdminSession} from '@/lib/admin-session';
import {isLeadStorageConfigured, listLeads} from '@/lib/leads';

export async function GET() {
  if (!(await hasAdminSession())) {
    return NextResponse.json({error: 'Unauthorized'}, {status: 401});
  }

  try {
    return NextResponse.json(
      {leads: await listLeads(), storageConfigured: isLeadStorageConfigured()},
      {headers: {'Cache-Control': 'private, no-store'}},
    );
  } catch (error) {
    console.error('Reading leads failed:', error);
    return NextResponse.json({error: 'Failed to load lead data'}, {status: 502});
  }
}
