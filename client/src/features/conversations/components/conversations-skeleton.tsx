export default function ConversationsSkeleton() {
  return (
    <div className="flex-1 flex flex-col bg-gray-100 rounded-xl overflow-y-auto border mt-4 lg:mt-0">
      <h2 className="font-medium text-xl p-4 border-b">Chats</h2>
      {[...Array(6)].map((_, i) => (
        <div key={i} className="border-b">
          <div className="flex items-center gap-3 p-4 animate-pulse">
            <div className="rounded-full w-9 h-9 bg-gray-300 shrink-0"></div>
            <div className="flex-1 space-y-2">
              <div className="h-3 bg-gray-300 rounded w-32"></div>
              <div className="h-3 bg-gray-300 rounded w-48"></div>
              <div className="h-3 bg-gray-300 rounded w-40"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
