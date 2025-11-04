export function Footer() {
  return (
    <footer className="bg-white border-t border-neutral-200 mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-6">
          <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-y-0 sm:space-x-6">
            <div className="flex items-center space-x-2">
              <div className="h-6 w-6 rounded-full bg-primary-600 flex items-center justify-center">
                <span className="text-white font-bold text-xs">S</span>
              </div>
              <span className="text-sm font-medium text-neutral-900">
                Sustainable Products
              </span>
            </div>
            <div className="text-sm text-neutral-600">
              © 2025 Sustainable Product Recommender
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}