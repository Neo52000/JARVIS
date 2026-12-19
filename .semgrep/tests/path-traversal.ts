import { readFile } from 'node:fs/promises';
import path from 'node:path';

declare function resolveInside(root: string, rel: string): Promise<string>;
declare function buildObjectKey(...segments: string[]): string;
declare function useParams(): Record<string, string>;
declare const supabase: any;

export async function handler(req: Request) {
  const name = new URL(req.url).searchParams.get('file');
  // ruleid: ts-request-input-to-storage-object-key
  await supabase.storage.from('release-bundles').download(`bundles/${name}`);
  // ok: ts-request-input-to-storage-object-key
  await supabase.storage.from('release-bundles').download(buildObjectKey('bundles', name as string));
  // ok: ts-request-input-to-storage-object-key
  await supabase.storage.from('animation-assets').download('static/logo.png');
}

export async function readReport(req: Request) {
  const name = new URL(req.url).searchParams.get('file');
  // ruleid: ts-request-input-to-filesystem-path
  await readFile(path.join('/srv/files', name as string));
  // ok: ts-request-input-to-filesystem-path
  await readFile(await resolveInside('/srv/files', name as string));
}

export async function Page() {
  const { id } = useParams();
  // ruleid: ts-request-input-to-storage-object-key
  await supabase.storage.from('animation-assets').download(`${id}/anim.json`);
  // ok: ts-request-input-to-storage-object-key
  await supabase.storage.from('animation-assets').download(buildObjectKey(id, 'anim.json'));
}

export async function upload(file: File, userId: string) {
  // ok: ts-request-input-to-storage-object-key
  await supabase.storage.from('animation-assets').upload(`${userId}/anim-${Date.now()}.json`, file);
}
