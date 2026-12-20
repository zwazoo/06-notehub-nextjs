import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';

import Notes from './Notes.client';
import { fetchNotes } from '@/lib/api';

async function Page() {
  const queryClient = new QueryClient();

  await queryClient.query({
    queryKey: ['notes', '', 1],
    queryFn: () => fetchNotes({ search: '', page: 1, perPage: 12 }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Notes />
    </HydrationBoundary>
  );
}

export default Page;
