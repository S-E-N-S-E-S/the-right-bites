'use client';

export default function DeadFish({ message = "Something went wrong", onRetry }) {
  return (
    <div className="dead-fish-container">
      <div className="dead-fish-icon">🐟</div>
      <h2>Oops! Something&apos;s Fishy...</h2>
      <p>{message}</p>
      {onRetry && (
        <button className="btn btn-primary btn-lg" onClick={onRetry}>
          Try Again 🔄
        </button>
      )}
      <p style={{ fontSize: 'var(--text-xs)', marginTop: 'var(--space-4)' }}>
        Even fish have bad days. Give it another shot!
      </p>
    </div>
  );
}
