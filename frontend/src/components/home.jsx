function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="text-center px-6">

        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Welcome to MyApp
        </h1>

        <p className="text-gray-600 dark:text-gray-300 text-lg max-w-xl">
          This is a simple home page built with React and Tailwind CSS.
          You can add your website content here.
        </p>

        <button
          className="mt-6 px-6 py-3 rounded-lg bg-blue-600 text-white 
          hover:bg-blue-700 transition duration-300"
        >
          Get Started
        </button>

      </div>
    </div>
  );
}

export default Home;