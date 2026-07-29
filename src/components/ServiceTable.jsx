export default function ServiceTable({ sections }) {
  if (!sections || sections.length === 0) return null

  function renderContent(content) {
    if (Array.isArray(content)) {
      return (
        <ul className="space-y-2">
          {content.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-gov-blue mt-1.5 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      )
    }
    if (typeof content === 'string') {
      return <p className="text-sm text-text-secondary leading-relaxed">{content}</p>
    }
    return content
  }

  return (
    <div className="space-y-6">
      {sections.map((section, i) => (
        <div key={i} className="bg-white rounded-xl border border-gray-border overflow-hidden">
          <div className="px-5 py-4 bg-gov-blue/5 border-b border-gray-border">
            <h3 className="font-bold text-text-primary text-base md:text-lg">{section.title}</h3>
          </div>
          <div className="px-5 py-4">
            {renderContent(section.content)}
          </div>
        </div>
      ))}
    </div>
  )
}
