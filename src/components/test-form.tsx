import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const formSchema = z.object({
  notInitialized: z.string(),
  initializedEmpty: z.string(),
  initializedVaild: z.string(),
});

type FormInputs = z.infer<typeof formSchema>;

export function TestForm() {
  const {
    register,
    formState: { dirtyFields },
  } = useForm<FormInputs>({
    mode: 'onBlur',
    defaultValues: {
      initializedEmpty: '',
      initializedVaild: 'sample',
    },
    resolver: zodResolver(formSchema),
  });

  const getBorderColor = (field: keyof FormInputs) => {
    return dirtyFields[field] ? '2px solid #2cac4c' : '1px solid';
  };

  return (
    <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <p>各項目はonBlurでdirtyFieldsがtrueになる場合、緑枠が付きます。</p>
      <div>
        <label htmlFor="notInitialized">初期値なし</label>
        <input
          id="notInitialized"
          type="text"
          {...register('notInitialized')}
          style={{
            width: 'calc(100% - 1rem)',
            display: 'block',
            padding: '0.5rem',
            marginTop: '0.25rem',
            border: getBorderColor('notInitialized'),
          }}
        />
      </div>

      <div>
        <label htmlFor="initializedEmpty">初期値あり（空文字）</label>
        <input
          id="initializedEmpty"
          type="text"
          {...register('initializedEmpty')}
          style={{
            width: 'calc(100% - 1rem)',
            display: 'block',
            padding: '0.5rem',
            marginTop: '0.25rem',
            border: getBorderColor('initializedEmpty'),
          }}
        />
      </div>

      <div style={{ width: '100%' }}>
        <label htmlFor="initializedVaild">初期値あり（文字あり）</label>
        <input
          id="initializedVaild"
          type="text"
          {...register('initializedVaild')}
          style={{
            width: 'calc(100% - 1rem)',
            display: 'block',
            padding: '0.5rem',
            marginTop: '0.25rem',
            border: getBorderColor('initializedVaild'),
          }}
        />
      </div>
    </form>
  );
}
