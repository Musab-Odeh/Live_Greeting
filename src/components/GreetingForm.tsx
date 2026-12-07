import type { ChangeEvent, FormEvent } from 'react';

interface GreetingFormProps {
  name: string;
  onNameChange: (value: string) => void;
  onAddName: () => void;
}

export function GreetingForm({
  name,
  onNameChange,
  onAddName,
}: GreetingFormProps) {
  const isEmpty = name.trim().length === 0;

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    onNameChange(e.target.value);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isEmpty) return;
    onAddName();
  }

  return (
    <form className="greeting-form" onSubmit={handleSubmit}>
      <label className="field-label" htmlFor="name-input">
        Your name
      </label>

      <div className="input-row">
        <input
          id="name-input"
          className="name-input"
          type="text"
          placeholder="Type a name..."
          value={name}
          onChange={handleChange}
        />

        <button
          className="add-button"
          type="submit"
          disabled={isEmpty}
        >
          Add
        </button>
      </div>
    </form>
  );
}