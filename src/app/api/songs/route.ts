//api/songs
import {data} from '@/app/lib/data';
import { headers } from 'next/headers';
import path from 'path';
import z from 'zod';

const SongSchema = z.object({
  id: z.number().min(1),
  title: z.string().min(1),
  artist: z.string().min(1),
  album: z.string().min(1),
  duration: z.number().min(0),
  genre: z.string().optional(),
});





export async function GET(request: Request) {
  return Response.json(data.songs);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const valid  = await SongSchema.parseAsync(body);
    if(!valid) return Response.json({ error: "Invalid data" }, { status: 400 });
    data.songs.push(body);
    return Response.json(null, { status: 201 });
  } catch (error: { message: string } | unknown) {
    let err = error;
    if (error instanceof z.ZodError) {
        err= error.issues.map(issue => ({path: issue.path, message: issue.message}));
      return Response.json({ error: err }, { status: 400 });
    }
    return Response.json({ error: "algo ha fallado prueba de nuevo" }, { status: 500 });
  }
}

