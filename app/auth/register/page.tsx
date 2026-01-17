export default function NotFound() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center text-center px-4">
            <h1 className="text-6xl font-bold text-gray-900">404</h1>
            <p className="mt-4 text-lg text-gray-600">
                The page you are looking for cannot be found.
            </p>

            <a
                href="/"
                className="mt-6 inline-block rounded-md bg-black px-6 py-2 text-white hover:bg-gray-800 transition"
            >
                Back to Home
            </a>
        </div>
    )
}
