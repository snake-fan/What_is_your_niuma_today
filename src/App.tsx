import { categories } from './data/categories';
import { cowProfiles } from './data/cowProfiles';
import { questions } from './data/questions';
import { useQuizSession } from './hooks/useQuizSession';
import { HomePage } from './pages/HomePage';
import { QuizPage } from './pages/QuizPage';
import { ResultPage } from './pages/ResultPage';

const App = () => {
  const session = useQuizSession();

  return (
    <div className="app-shell">
      <div className="app-shell__backdrop app-shell__backdrop--one" />
      <div className="app-shell__backdrop app-shell__backdrop--two" />

      {session.view === 'home' ? (
        <HomePage
          questionCount={questions.length}
          cowCount={cowProfiles.length}
          categoryCount={categories.length}
          onStart={session.startQuiz}
        />
      ) : null}

      {session.view === 'quiz' ? (
        <QuizPage
          questions={questions}
          answers={session.answers}
          currentQuestionIndex={session.currentQuestionIndex}
          answeredCount={session.answeredCount}
          completionRate={session.completionRate}
          onAnswer={session.answerQuestion}
          onNext={session.goToNextQuestion}
          onPrevious={session.goToPreviousQuestion}
          onSubmit={session.submitQuiz}
        />
      ) : null}

      {session.view === 'result' ? (
        <ResultPage
          result={session.result}
          onRestart={session.restartQuiz}
          onBackHome={session.backHome}
        />
      ) : null}
    </div>
  );
};

export default App;
