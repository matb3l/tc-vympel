import { RootPage, generatePageMetadata } from '@payloadcms/next/views';
import type { SanitizedConfig } from 'payload';
import { importMap } from '../importMap';

type Args = {
  params: Promise<{ segments: string[] }>;
  searchParams: Promise<{ [key: string]: string | string[] }>;
};

const config = import('@payload-config') as unknown as Promise<SanitizedConfig>;

export const generateMetadata = ({ params, searchParams }: Args) =>
  generatePageMetadata({ config, params, searchParams });

export default function Page({ params, searchParams }: Args) {
  return RootPage({ config, params, searchParams, importMap });
}