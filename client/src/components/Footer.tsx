export function Footer() {
  return (
    <footer className="bg-[#021024] text-gray-400 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <span className="text-2xl font-display font-bold text-white">DataSeek Solutions</span>
            <p className="mt-2 text-sm">© {new Date().getFullYear()} DataSeek Solutions. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
