export type ViewMode = '3d' | '2d'

const VIEW_MODE_OPTIONS: readonly { value: ViewMode; label: string }[] = [
  { value: '3d', label: '3D' },
  { value: '2d', label: '2D' },
]

type ViewModeSwitchProps = {
  viewMode: ViewMode
  onChange: (viewMode: ViewMode) => void
}

export function ViewModeSwitch({ viewMode, onChange }: ViewModeSwitchProps) {
  return (
    <div className="view-switch" role="group" aria-label="Mode d'affichage">
      {VIEW_MODE_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className="view-switch__option"
          aria-pressed={viewMode === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
