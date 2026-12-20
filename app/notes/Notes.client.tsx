'use client';

import { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { keepPreviousData, useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useDebouncedCallback } from 'use-debounce';

import { fetchNotes, createNote, deleteNote } from '@/lib/api';
import type { NewNote } from '@/types/note';
import SearchBox from '@/components/SearchBox/SearchBox';
import Pagination from '@/components/Pagination/Pagination';
import NoteList from '@/components/NoteList/NoteList';
import Modal from '@/components/Modal/Modal';
import NoteForm from '@/components/NoteForm/NoteForm';

import css from './NotesPage.module.css';

function Notes() {
  const queryClient = useQueryClient();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['notes', searchQuery, page],
    queryFn: () => fetchNotes({ search: searchQuery, page, perPage: 12 }),
    placeholderData: keepPreviousData,
    refetchOnMount: false,
  });

  const { notes, totalPages } = data || { notes: [], totalPages: 0 };

  const { mutate: deleteNoteMutation } = useMutation({
    mutationFn: (id: string) => deleteNote(id),
    onSuccess: () => {
      toast.success('Note deleted successfully.');
      queryClient.invalidateQueries({ queryKey: ['notes', searchQuery, page] });
    },
    onError: () => {
      toast.error('Failed to delete note.');
    },
  });

  const { mutate: createNoteMutation } = useMutation({
    mutationFn: (note: NewNote) => createNote(note),
    onSuccess: () => {
      toast.success('Note created successfully.');
      queryClient.invalidateQueries({ queryKey: ['notes', searchQuery, page] });
    },
    onError: () => {
      toast.error('Failed to create note.');
    },
  });

  useEffect(() => {
    if (notes.length === 0 && searchQuery && !isLoading && !isError) {
      toast.error('No notes found for your request.');
    }
  }, [notes.length, searchQuery, isLoading, isError]);

  const handleSearch = useDebouncedCallback((query: string) => {
    setSearchQuery(query);
    setPage(1);
  }, 300);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleCreate = (note: NewNote) => {
    createNoteMutation(note);
    closeModal();
  };

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onSearch={handleSearch} />

        {totalPages > 1 && <Pagination totalPages={totalPages} page={page} setPage={setPage} />}

        <button className={css.button} onClick={openModal}>
          Create note +
        </button>
      </header>

      <Toaster position="top-center" reverseOrder={false} />

      {notes.length > 0 && <NoteList notes={notes} onDelete={deleteNoteMutation} />}

      {isModalOpen && (
        <Modal onClose={closeModal}>
          <NoteForm onSubmit={handleCreate} onClose={closeModal} />
        </Modal>
      )}
    </div>
  );
}

export default Notes;
