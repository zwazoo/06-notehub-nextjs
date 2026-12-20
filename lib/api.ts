import axios from 'axios';
import type { Note, NewNote } from '../types/note';

const noteHubClient = axios.create({
  baseURL: 'https://notehub-public.goit.study/api',
  headers: {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
  },
});

interface FetchNotesParams {
  page?: number;
  perPage?: number;
  search?: string;
}

interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

export async function fetchNotes({
  page = 1,
  perPage = 12,
  search = '',
}: FetchNotesParams): Promise<FetchNotesResponse> {
  const params: FetchNotesParams = { page, perPage };

  if (search.trim()) {
    params.search = search.trim();
  }

  const response = await noteHubClient.get<FetchNotesResponse>('/notes', {
    params,
  });

  return response.data;
}

export async function createNote(note: NewNote): Promise<Note> {
  const response = await noteHubClient.post<Note>('/notes', note);

  return response.data;
}

export async function deleteNote(id: string): Promise<Note> {
  const response = await noteHubClient.delete<Note>(`/notes/${id}`);

  return response.data;
}

export async function fetchNoteById(id: string): Promise<Note> {
  const response = await noteHubClient.get<Note>(`/notes/${id}`);

  return response.data;
}
