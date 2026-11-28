export default function ErrorAlert({ message }) {
  return (
    <div className="alert alert-danger my-4" role="alert">
      <strong>Error:</strong> {message}
    </div>
  );
}