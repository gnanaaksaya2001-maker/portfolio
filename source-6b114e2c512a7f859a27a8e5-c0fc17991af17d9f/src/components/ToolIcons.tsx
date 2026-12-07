/** App-tile icons for design software, styled after each app's colours. */
const toolIcons: Record<string, { mark: string; bg: string; fg: string }> = {
  'Adobe Photoshop': { mark: 'Ps', bg: '#001e36', fg: '#31a8ff' },
  'Adobe Illustrator': { mark: 'Ai', bg: '#330000', fg: '#ff9a00' },
  'Adobe After Effects': { mark: 'Ae', bg: '#00005b', fg: '#9999ff' },
  'Adobe InDesign': { mark: 'Id', bg: '#49021f', fg: '#ff3366' },
}

/** True when every tool in the list has an icon, so the list can render as tiles. */
export function hasToolIcons(tools: string[]) {
  return tools.length > 0 && tools.every((t) => t in toolIcons)
}

export function ToolIcons({ tools }: { tools: string[] }) {
  return (
    <ul className="flex flex-wrap gap-5">
      {tools.map((t) => {
        const icon = toolIcons[t]
        return (
          <li key={t} className="flex w-20 flex-col items-center gap-2 text-center">
            <span
              aria-hidden="true"
              className="grid size-14 place-items-center rounded-[14px] border-2 text-xl font-semibold tracking-tight shadow-sm"
              style={{ background: icon.bg, color: icon.fg, borderColor: icon.fg }}
            >
              {icon.mark}
            </span>
            <span className="text-xs leading-tight text-ink/70">
              {t.replace(/^Adobe /, '')}
            </span>
          </li>
        )
      })}
    </ul>
  )
}
