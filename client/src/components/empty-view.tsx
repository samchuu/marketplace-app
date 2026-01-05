interface EmptyViewProps {
  title: string
  description: string
}

export default function EmptyView({ title, description }: EmptyViewProps) {
  return (
    <div className="flex flex-col items-center justify-center h-[calc(100vh-8rem)] px-6 my-8 border-2 border-dashed rounded-xl bg-gray-50">
      <div className="text-center px-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="mt-2 text-sm text-gray-500">{description}</p>
      </div>
    </div>
  )
}
