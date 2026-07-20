function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-800 shadow-inner mt-auto transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-6 text-center">

        <p className="text-gray-600 dark:text-gray-300">
          © {new Date().getFullYear()} MyApp. All rights reserved.
        </p>

        <div className="mt-3 flex justify-center gap-5">
          <a
            href="#"
            className="text-gray-500 dark:text-gray-400 hover:text-blue-600"
          >
            Privacy
          </a>

          <a
            href="#"
            className="text-gray-500 dark:text-gray-400 hover:text-blue-600"
          >
            Terms
          </a>

          <a
            href="#"
            className="text-gray-500 dark:text-gray-400 hover:text-blue-600"
          >
            Contact
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;