import {randomUUID} from 'node:crypto';
import {createClient} from '@sanity/client';
import {z} from 'zod';
import {apiVersion, dataset, projectId} from '@/lib/sanity/env';

export const leadSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(120),
  email: z.string().trim().email('Please enter a valid email address').max(254),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number')
    .max(30)
    .regex(/^[+()\d\s.-]+$/, 'Please enter a valid phone number'),
  blogTitle: z.string().trim().max(200).optional().default(''),
  blogSlug: z.string().trim().max(200).optional().default(''),
});

export type LeadInput = z.output<typeof leadSchema>;
export type Lead = LeadInput & {id: string; submittedAt: string};

function getLeadsClient() {
  const token = process.env.SANITY_API_WRITE_TOKEN || process.env.SANITY_API_TOKEN;
  if (!token || !projectId) return null;

  return createClient({projectId, dataset, apiVersion, token, useCdn: false, perspective: 'raw'});
}

export function isLeadStorageConfigured() {
  return getLeadsClient() !== null;
}

/**
 * The dataset is public, and Sanity only hides documents whose ID contains a dot from
 * anonymous readers. The `lead.` prefix is therefore what keeps personal data private.
 */
const LEAD_ID_PREFIX = 'lead.';

export async function saveLead(input: LeadInput) {
  const client = getLeadsClient();
  if (!client) return false;

  await client.create({
    _id: `${LEAD_ID_PREFIX}${randomUUID()}`,
    _type: 'blogLead',
    ...input,
    submittedAt: new Date().toISOString(),
  });

  return true;
}

export async function listLeads(): Promise<Lead[]> {
  const client = getLeadsClient();
  if (!client) return [];

  return client.fetch<Lead[]>(
    `*[_type == "blogLead" && !(_id in path("drafts.**"))] | order(submittedAt desc)[0...1000]{
      "id": _id, name, email, phone, blogTitle, blogSlug, submittedAt
    }`,
    {},
    {cache: 'no-store'},
  );
}
