export function EmptyInputCard() {
  return (
    <aside className="empty-input-card" aria-label="Empty input behavior">
      <p className="card-eyebrow">EMPTY INPUT</p>

      <div className="preview-row" aria-hidden="true">
        <span className="preview-input">Type a name...</span>
        <span className="preview-button">Add</span>
      </div>

      <p className="empty-input-note">
        Add is disabled until something is typed; the greeting is hidden
      </p>
    </aside>
  );
}

export function BottomCallouts() {
  return (
    <section className="callouts-grid" aria-label="How it works">
      <article className="callout-card">
        <h3 className="callout-title">CONTROLLED INPUT</h3>
        <p className="callout-body">
          <code>value=&#123;name&#125;</code> + <code>onChange</code>
          <br />
          updates state on each key
        </p>
      </article>

      <article className="callout-card">
        <h3 className="callout-title">LIVE TEXT</h3>
        <p className="callout-body">
          &ldquo;Hello, &#123;name&#125;!&rdquo; re-renders as
          <br />
          you type
        </p>
      </article>

      <article className="callout-card">
        <h3 className="callout-title">SUBMIT</h3>
        <p className="callout-body">
          adds to the list with <code>[...prev, name]</code>, then clears the input
        </p>
      </article>
    </section>
  );
}