import { useId } from 'react';
import { Formik, Field, ErrorMessage, Form } from 'formik';
import type { FormikHelpers } from 'formik';
import * as Yup from 'yup';
import css from './NoteForm.module.css';
import type { NewNote, NoteTag } from '../../types/note';

const Schema = Yup.object({
  title: Yup.string().required('Required').min(3, 'Too Short!').max(50, 'Too Long!'),
  content: Yup.string().max(500, 'Too Long!'),
  tag: Yup.string()
    .required('Required')
    .oneOf(['Todo', 'Work', 'Personal', 'Meeting', 'Shopping'] as NoteTag[]),
});

const initialValues: NewNote = { title: '', content: '', tag: 'Todo' };

interface NoteFormProps {
  onSubmit: (values: NewNote) => void;
  onClose: () => void;
}

function NoteForm({ onSubmit, onClose }: NoteFormProps) {
  const fieldId = useId();

  const handleSubmit = (values: NewNote, actions: FormikHelpers<NewNote>) => {
    onSubmit(values);
    actions.resetForm();
  };

  return (
    <Formik initialValues={initialValues} validationSchema={Schema} onSubmit={handleSubmit}>
      {({ isSubmitting }) => (
        <Form className={css.form}>
          <div className={css.formGroup}>
            <label htmlFor={fieldId + '-title'}>Title</label>
            <Field id={fieldId + '-title'} type="text" name="title" className={css.input} />
            <ErrorMessage name="title" component="span" className={css.error} />
          </div>

          <div className={css.formGroup}>
            <label htmlFor={fieldId + '-content'}>Content</label>
            <Field
              as="textarea"
              id={fieldId + '-content'}
              name="content"
              rows={8}
              className={css.textarea}
            />
            <ErrorMessage name="content" component="span" className={css.error} />
          </div>

          <div className={css.formGroup}>
            <label htmlFor={fieldId + '-tag'}>Tag</label>
            <Field as="select" id={fieldId + '-tag'} name="tag" className={css.select}>
              <option value="Todo">Todo</option>
              <option value="Work">Work</option>
              <option value="Personal">Personal</option>
              <option value="Meeting">Meeting</option>
              <option value="Shopping">Shopping</option>
            </Field>
            <ErrorMessage name="tag" component="span" className={css.error} />
          </div>

          <div className={css.actions}>
            <button type="button" className={css.cancelButton} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className={css.submitButton} disabled={isSubmitting}>
              Create note
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
}

export default NoteForm;
