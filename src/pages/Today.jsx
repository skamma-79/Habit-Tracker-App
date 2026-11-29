import { useContext, useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Archive, CalendarDays, CheckCircle2, ChartNoAxesColumn, Sprout, Sparkles } from "lucide-react";

import { HabitContext } from "../context/HabitContextValue";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
import HabitCard from "../components/HabitCard";
import ProgressBar from "../components/ProgressBar";
import WeekGrid from "../components/WeekGrid";
import QuoteCard from "../components/QuoteCard";
import HabitForm from "../components/HabitForm";
import ConfirmModal from "../components/ConfirmModal";
import EmptyState from "../components/EmptyState";
import LoadingSkeleton from "../components/LoadingSkeleton";
import { getRandomQuote } from "../services/quoteService";
import { getLocalDateKey } from "../utils/streakCalculator";
import { getHabitColorClass } from "../utils/habitColor";

function Today() {
  const { habits, saveHabit, deleteHabit, archiveHabit, toggleHabit } =
    useContext(HabitContext);

  const [showForm, setShowForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [habitToDelete, setHabitToDelete] = useState(null);

  const [quote, setQuote] = useState(null);
  const [quoteLoading, setQuoteLoading] = useState(true);
  const [quoteError, setQuoteError] = useState("");

  useEffect(() => {
    let isActive = true;

    async function fetchQuote() {
      try {
        setQuoteLoading(true);
        setQuoteError("");
        const data = await getRandomQuote();
        if (isActive) setQuote(data);
      } catch {
        if (isActive) setQuoteError("Quote load nahi ho paya. Please try again later.");
      } finally {
        if (isActive) setQuoteLoading(false);
      }
    }

    fetchQuote();
    return () => {
      isActive = false;
    };
  }, []);

  const today = getLocalDateKey();
  const todayWeekday = new Date().toLocaleDateString("en-US", {
    weekday: "long",
  });

  const activeHabits = habits.filter((habit) => !habit.archived);
  const todayHabits = activeHabits.filter(
    (habit) =>
      habit.frequency === "Daily" ||
      habit.selectedDays?.includes(todayWeekday)
  );

  const completed = todayHabits.filter((habit) =>
    (habit.completionDates || []).includes(today)
  ).length;

  const progress = todayHabits.length
    ? Math.round((completed / todayHabits.length) * 100)
    : 0;

  function openEdit(habit) {
    setEditingHabit(habit);
    setShowForm(true);
  }

  function confirmDelete() {
    if (habitToDelete) deleteHabit(habitToDelete.id);
    setHabitToDelete(null);
  }

  return (
    <>
      <section className="today-overview-stack" aria-label="Today's dashboard overview">
        <Header />

        <section className="overview-banner" aria-labelledby="overview-title">
          <div className="overview-banner-copy">
            <span className="overview-eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              YOUR DAILY PROGRESS
            </span>
            <h1 id="overview-title">Today's Overview</h1>
            <p>Small steps create big changes. Keep going!</p>
          </div>

          <div className="overview-art" aria-hidden="true">
            <span className="overview-art-orbit" />
            <span className="overview-art-leaf overview-art-leaf-one" />
            <span className="overview-art-leaf overview-art-leaf-two" />
            <div className="overview-art-icon">
              <Sprout size={38} strokeWidth={1.8} />
            </div>
            <span className="overview-art-spark overview-art-spark-one">✦</span>
            <span className="overview-art-spark overview-art-spark-two">✧</span>
          </div>
        </section>

        <div className="stats-grid overview-stats-grid" aria-label="Today's habit summary">
          <StatCard
            title="Today's Habits"
            value={todayHabits.length}
            subtitle="Scheduled for today"
            icon={CalendarDays}
            tone="lavender"
          />
          <StatCard
            title="Completed"
            value={completed}
            subtitle="Keep going!"
            icon={CheckCircle2}
            tone="mint"
          />
          <StatCard
            title="Progress"
            value={`${progress}%`}
            subtitle="Today's progress"
            icon={ChartNoAxesColumn}
            tone="peach"
          />
        </div>
      </section>

      {todayHabits.length > 0 && completed === todayHabits.length && (
        <div className="completion-celebration" role="status">
          🎉 Amazing work! You completed all your habits for today. Keep the momentum going!
        </div>
      )}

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

        {todayHabits.length === 0 ? (
          <EmptyState
            title="No habits scheduled for today"
            message="You can add a daily habit or choose specific weekdays in your habit schedule."
            actionLabel="Add a habit"
            onAction={() => {
              setEditingHabit(null);
              setShowForm(true);
            }}
          />
        ) : (
          <div className="today-habit-grid">
            {todayHabits.map((habit) => (
              <div className={`habit-row habit-tone ${getHabitColorClass(habit.id)}`} key={habit.id}>
                <HabitCard habit={habit} onToggle={toggleHabit} />
                <div className="habit-actions">
                  <button onClick={() => openEdit(habit)} title="Edit" aria-label={`Edit ${habit.name}`}>
                    <Pencil size={17} />
                  </button>
                  <button onClick={() => archiveHabit(habit.id)} title="Archive" aria-label={`Archive ${habit.name}`}>
                    <Archive size={17} />
                  </button>
                  <button onClick={() => setHabitToDelete(habit)} title="Delete" aria-label={`Delete ${habit.name}`}>
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="right-widgets">
        <WeekGrid habits={activeHabits} />
        {quoteLoading ? (
          <LoadingSkeleton variant="quote" />
        ) : (
          <QuoteCard quote={quote} loading={false} error={quoteError} />
        )}
      </div>

      {showForm && (
        <HabitForm
          key={editingHabit?.id ?? "new"}
          onSave={saveHabit}
          onClose={() => {
            setShowForm(false);
            setEditingHabit(null);
          }}
          editingHabit={editingHabit}
        />
      )}

      {habitToDelete && (
        <ConfirmModal
          title="Delete this habit?"
          message={`“${habitToDelete.name}” and its completion history will be permanently deleted.`}
          confirmLabel="Delete habit"
          onCancel={() => setHabitToDelete(null)}
          onConfirm={confirmDelete}
          danger
        />
      )}
    </>
  );
}

export default Today;
