import { useState } from 'react';

interface WorldClockFormProps {
  onAdd: (
    title: string,
    timezone: number,
  ) => void;
}

function WorldClockForm({
  onAdd,
}: WorldClockFormProps) {
  const [title, setTitle] = useState('');
  const [timezone, setTimezone] = useState('');

  const handleSubmit = () => {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      return;
    }

    const offset = Number(timezone);

    if (Number.isNaN(offset)) {
      return;
    }

    if (offset < -12 || offset > 14) {
      return;
    }

    onAdd(trimmedTitle, offset);

    setTitle('');
    setTimezone('');
  };

  return (
    <div className="form">
      <div className="form-group">
        <label htmlFor="title">
          Название
        </label>

        <input
          id="title"
          type="text"
          value={title}
          onChange={(event) =>
            setTitle(event.target.value)
          }
        />
      </div>

      <div className="form-group">
        <label htmlFor="timezone">
          Временная зона
        </label>

        <input
          id="timezone"
          type="number"
          step="0.5"
          value={timezone}
          onChange={(event) =>
            setTimezone(event.target.value)
          }
        />
      </div>

      <button
        type="button"
        onClick={handleSubmit}
      >
        Добавить
      </button>
    </div>
  );
}

export default WorldClockForm;