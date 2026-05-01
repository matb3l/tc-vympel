import { NotFoundPage } from '@payloadcms/next/views';
import type { SanitizedConfig } from 'payload';
import { importMap } from '../importMap';

type Args = {
  params: Promise<{ segments: string[] }>;
  searchParams: Promise<{ [key: string]: string | string[] }>;
};

const config = import('@payload-config') as unknown as Promise<SanitizedConfig>;

export default function NotFound({ params, searchParams }: Args) {
  return NotFoundPage({ config, params, searchParams, importMap });
}