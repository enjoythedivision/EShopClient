export default function Loading({ message = "Loading records…" }) {
  return (
    <main className="products container" id="main" tabIndex={-1} aria-busy="true">
      <h1>{message}</h1>
      <p role="status">The server may need a minute to wake up after inactivity. Thanks for waiting!</p>
    </main>
  );
}
