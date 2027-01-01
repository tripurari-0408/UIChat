import "./App.css";

function LoginPage() {
  return (
    <main className="bg-amber-100 flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-80 pt-4 rounded-4xl border-2 border-black bg-gray-100 h-142 overflow-hidden">
        <h1 className="text-3xl font-bold text-purple-600 text-left m-8">
          Hi, <br />
          Welcome back.
        </h1>
        <section className="m-4 flex flex-col gap-2 p-2">
          <p>Username or email</p>
          <input
            className="p-2 rounded-2xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            type="text"
            placeholder="Enter your username or email"
          />
          <p>Password</p>
          <input
            className="p-2 rounded-2xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            type="password"
            placeholder="* * * * * * * *"
          />
          <a href="#" className="text-blue-500 hover:underline flex items-end justify-end">
            forgot password?
          </a>
          <button className="bg-blue-500 text-white p-2 rounded-2xl hover:bg-blue-600 transition-colors mt-8">
            Login
          </button>
        </section>
      </div>
    </main>
  );
}

export default LoginPage;
