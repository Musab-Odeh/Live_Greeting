import { useState } from 'react';
import { Header } from './components/Header';
import { GreetingForm } from './components/GreetingForm';
import { LiveGreeting } from './components/LiveGreeting';
import { NameList } from './components/NameList';
import { BottomCallouts, EmptyInputCard } from './components/InfoCallouts';
import './App.css';

export function App() {
  const [name, setName] = useState<string>('');
  const [names, setNames] = useState<string[]>([]);

  function handleAddName() {
    const trimmed = name.trim();
    if (!trimmed) return;

    setNames((prev) => [...prev, trimmed]);
    setName('');
  }

  return (
    <main className="page-shell">
      <div className="app-window">
        <Header />

        <div className="workspace-grid">
          <section className="main-card" aria-label="Live greeting form and list">
            <GreetingForm
              name={name}
              onNameChange={setName}
              onAddName={handleAddName}
            />

            <LiveGreeting name={name} />

            <NameList names={names} />
          </section>

          <EmptyInputCard />
        </div>

        <BottomCallouts />
      </div>
    </main>
  );
}

export default App;