import { sql } from '@/lib/db';
import { isId } from '@/lib/validate';

export async function GET(_, { params }) {
  const { id } = await params;
  const [row] = isId(id) ? await sql`select image_data, image_type from actions where id = ${id}` : [];
  if (!row?.image_data) return new Response('Introuvable', { status: 404 });
  return new Response(new Uint8Array(row.image_data), {
    headers: { 'Content-Type': row.image_type, 'Cache-Control': 'public, max-age=300' },
  });
}
