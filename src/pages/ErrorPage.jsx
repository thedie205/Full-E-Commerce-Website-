import { Link } from 'react-router-dom'

const ErrorPage = () => {
  return (
    <main
      className="w-full px-4 sm:px-6 lg:px-20 xl:px-32 py-6 flex flex-col items-center justify-center gap-4 overflow-hidden h-[calc(100vh-112px)]"
      role="main"
      aria-labelledby="error-title"
    >
      <h1 id="error-title" className="text-4xl sm:text-5xl font-bold text-black text-center">
        404 - Page Not Found
      </h1>

      <p className="text-sm text-black/80 text-center">
        Your visited page was not found. You may go to the home page.
      </p>

      <Link
        to="/"
        className="w-44 h-9 flex items-center justify-center text-xs bg-[#DB4444] text-white rounded-sm hover:bg-[#c33b3b] transition-all duration-300"
      >
        Back to home page
      </Link>
    </main>
  )
}

export default ErrorPage