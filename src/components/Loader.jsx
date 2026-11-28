export default function Loader({ message = 'Loading data...' }) {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center my-5">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-2 text-muted">{message}</p>
    </div>
  );
}