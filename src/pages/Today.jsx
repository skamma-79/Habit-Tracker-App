
import { useContext, useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Archive } from "lucide-react";

import { HabitContext } from "../context/HabitContext";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
import HabitCard from "../components/HabitCard";
import ProgressBar from "../components/ProgressBar";
import WeekGrid from "../components/WeekGrid";
import QuoteCard from "../components/QuoteCard";
import HabitForm from "../components/HabitForm";
import { getRandomQuote } from "../services/quoteService";

function Today() {
  const {
    habits,
    saveHabit,
    deleteHabit,
    archiveHabit,
    toggleHabit,
  } = useContext(HabitContext);

  const [showForm, setShowForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);

  const [quote, setQuote] = useState(null);
  const [quoteLoading, setQuoteLoading] = useState(true);
  const [quoteError, setQuoteError] = useState("");

  useEffect(() => {
    async function fetchQuote() {
      try {
        setQuoteLoading(true);
        setQuoteError("");

        const data = await getRandomQuote();
        setQuote(data);
      } catch (error) {
        setQuoteError("Quote load nahi ho paya.");
      } finally {
        setQuoteLoading(false);
      }
    }

    fetchQuote();
  }, []);

  const activeHabits = habits.filter(h => !h.archived);
  const completed = activeHabits.filter(h => h.completed).length;

  const progress = activeHabits.length
    ? Math.round((completed / activeHabits.length) * 100)
    : 0;

  function openEdit(habit) {
    setEditingHabit(habit);
    setShowForm(true);
  }

  return (
    <>
      <Header />

      <h1>Today's Overview</h1>
      <p className="muted">Small steps create big changes.</p>

      <div className="stats-grid">
        <StatCard title="Total Habits" value={activeHabits.length} subtitle="Your daily goals" />
        <StatCard title="Completed" value={completed} subtitle="Keep going!" />
        <StatCard title="Progress" value={`${progress}%`} subtitle="Today's progress" />
      </div>

      <section className="today-section">
        <div className="section-heading">
          <h2>Today's Habits</h2>

          <button
            className="add-btn"
            onClick={() => {
              setEditingHabit(null);
              setShowForm(true);
            }}
          >
            <Plus size={18} /> Add Habit
          </button>
        </div>

        <ProgressBar progress={progress} />

        {activeHabits.length === 0 ? (
          <p>No habits yet. Add your first habit!</p>
        ) : (
          activeHabits.map(habit => (
            <div className="habit-row" key={habit.id}>
              <HabitCard habit={habit} onToggle={toggleHabit} />

              <div className="habit-actions">
                <button onClick={() => openEdit(habit)} title="Edit">
                  <Pencil size={17} />
                </button>

                <button onClick={() => archiveHabit(habit.id)} title="Archive">
                  <Archive size={17} />
                </button>

                <button onClick={() => deleteHabit(habit.id)} title="Delete">
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))
        )}
      </section>

      <div className="right-widgets">
        <WeekGrid />
        <QuoteCard
          quote={quote}
          loading={quoteLoading}
          error={quoteError}
        />
      </div>

      {showForm && (
        <HabitForm
          onSave={saveHabit}
          onClose={() => {
            setShowForm(false);
            setEditingHabit(null);
          }}
          editingHabit={editingHabit}
        />
      )}
    </>
  );
}

export default Today;
