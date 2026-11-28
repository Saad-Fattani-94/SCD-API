export default function UserCard({ user }) {
  return (
    <div className="col-md-4 col-lg-3 mb-4">
      <div className="card h-100 shadow-sm text-center p-3">
        <img
          src={user.image}
          alt={`${user.firstName} ${user.lastName}`}
          className="rounded-circle mx-auto mb-3 border"
          style={{ width: '90px', height: '90px', objectFit: 'cover' }}
        />
        <div className="card-body p-0">
          <h6 className="card-title mb-1">
            {user.firstName} {user.lastName}
          </h6>
          <p className="text-primary small mb-2">{user.company?.title}</p>
          <p className="card-text small text-muted mb-1">{user.email}</p>
          <p className="card-text small text-muted">{user.phone}</p>
        </div>
      </div>
    </div>
  );
}