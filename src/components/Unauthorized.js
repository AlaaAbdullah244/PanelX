function Unauthorized() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-900">
          Unauthorized
        </h2>
        <p className="text-center text-gray-600">
          You are not authorized to view this page.
        </p>
      </div>
    </div>
  );
}

export default Unauthorized;
