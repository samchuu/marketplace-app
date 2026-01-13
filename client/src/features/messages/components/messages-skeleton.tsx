export default function MessagesSkeleton() {
  return (
    <div className="flex-2 flex flex-col h-full bg-gray-100 rounded-xl border">
      <div className="bg-white lg:bg-transparent border-b">
        <div className="flex items-center gap-4 px-6 lg:px-0">
          <div className="flex items-center gap-2 lg:px-6 py-4 w-full">
            <div className="rounded-full w-10 h-10 bg-gray-300 animate-pulse"></div>
            <div className="h-4 bg-gray-300 rounded w-24 animate-pulse"></div>
          </div>
        </div>
      </div>
      <div className="pt-4 px-6 lg:px-0 overflow-y-auto flex-1 space-y-1">
        <div className="flex justify-start lg:px-5">
          <div className="px-3 py-2 bg-gray-300 rounded-md max-w-3xs sm:max-w-md h-10 w-48 animate-pulse"></div>
        </div>
        <div className="flex justify-end mt-4 lg:px-5">
          <div className="px-3 py-2 bg-gray-300 rounded-md max-w-3xs sm:max-w-md h-10 w-36 animate-pulse"></div>
        </div>
      </div>
      <div className="py-4">
        <div className="flex gap-2 items-center px-5">
          <div className="bg-white w-full p-2 rounded-full h-10 border animate-pulse"></div>
          <div className="bg-white rounded-full w-12 h-12 animate-pulse"></div>
        </div>
      </div>
    </div>
  )
}
