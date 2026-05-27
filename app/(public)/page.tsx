// app/(public)/page.tsx

// This is the main page for the public portal, which will be rendered within the layout.
export default function HomePage() {
    return (
        <div className="flex flex-col items-center justify-center text-center py-20 px-4">
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
                Welcome to Style Vault
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-2xl mb-8">
                Discover our latest collection of timeless fashion, curated just for you.
            </p>
            <a
                href="/collections"
                className="bg-gray-800 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-700 transition-colors duration-200 transform hover:scale-105"
            >
                Shop Now
            </a>
        </div>
    );
}

// To run this code, ensure you have a `globals.css` file in your `app` folder with basic styles.
// For a quick test, you can add this to your `globals.css`:
//
// @tailwind base;
// @tailwind components;
// @tailwind utilities;
//
// body {
//   font-family: 'Inter', sans-serif;
// }