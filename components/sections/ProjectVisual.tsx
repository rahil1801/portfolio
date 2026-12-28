import Image from 'next/image'
import type { Project } from '@/data/portfolio'

/** The project on its screen: a real screenshot, or a drawing of what it does. */
export function ProjectVisual({ project, sizes }: { project: Project; sizes: string }) {
  if (project.image) {
    return (
      <Image
        src={project.image.src}
        alt={project.image.alt}
        fill
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: project.image.position }}
      />
    )
  }
  const Diagram = { 'test-cases': TestCases, insurance: Insurance, blog: Blog }[project.diagram!]
  return (
    <svg
      viewBox="0 0 800 450"
      className="absolute inset-0 size-full font-sans"
      role="img"
      aria-label={diagramLabels[project.diagram!]}
      fill="none"
    >
      <rect width="800" height="450" fill="#f2ede5" />
      <Diagram color={project.field} />
    </svg>
  )
}

const diagramLabels = {
  'test-cases': 'Diagram: requirements go into a CrewAI agent using Gemini, and structured test cases come out',
  insurance: 'Diagram: age, BMI, children, sex, smoker and region feed a model that estimates the insurance cost',
  blog: 'Diagram: a post being written, next to a list of posts to manage',
}

const ink = '#17141a'
const line = '#cfc7bb'

function Lines({ x, y, widths, gap = 24, h = 9 }: { x: number; y: number; widths: number[]; gap?: number; h?: number }) {
  return (
    <>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height={h} rx={h / 2} fill={line} />
      ))}
    </>
  )
}

function TestCases({ color }: { color: string }) {
  return (
    <>
      <rect x="46" y="84" width="200" height="282" rx="12" fill="#fff" />
      <text x="68" y="124" fill={ink} fontSize="21" fontWeight="600">Requirements</text>
      <Lines x={68} y={150} widths={[150, 128, 156, 96]} />
      <Lines x={68} y={262} widths={[142, 156, 104]} />
      <path d="M246 225H312M488 225H540" stroke={color} strokeWidth="4" />
      <path d="m302 215 12 10-12 10M530 215l12 10-12 10" stroke={color} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="400" cy="225" r="84" fill={color} />
      <circle cx="400" cy="225" r="100" stroke={color} strokeWidth="2" strokeDasharray="5 9" />
      <text x="400" y="220" fill="#17141a" fontSize="23" fontWeight="700" textAnchor="middle">CrewAI agent</text>
      <text x="400" y="248" fill="#17141a" fontSize="18" textAnchor="middle">with Gemini</text>
      <text x="556" y="72" fill={ink} fontSize="21" fontWeight="600">Test cases</text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(556 ${90 + i * 72})`}>
          <rect width="200" height="60" rx="10" fill="#fff" />
          <circle cx="30" cy="30" r="12" fill={color} />
          <path d="m24 30 4.500 4.500 8-9" stroke="#17141a" strokeWidth="2.800" strokeLinecap="round" strokeLinejoin="round" />
          <Lines x={56} y={16} widths={[[118, 78], [96, 112], [122, 64], [88, 104]][i]} gap={19} />
        </g>
      ))}
    </>
  )
}

function Insurance({ color }: { color: string }) {
  const inputs: [string, number][] = [['Age', 0.46], ['BMI', 0.62], ['Children', 0.3], ['Sex', 1], ['Smoker', 0], ['Region', 0.7]]
  const dots = [[40, 214], [66, 186], [84, 206], [110, 166], [134, 184], [152, 142], [178, 150], [204, 116], [222, 134], [252, 88], [274, 104], [300, 62], [326, 74]]
  return (
    <>
      {inputs.map(([label, v], i) => (
        <g key={label} transform={`translate(52 ${64 + i * 58})`}>
          <text y="14" fill={ink} fontSize="20" fontWeight="550">{label}</text>
          <rect x="104" y="4" width="150" height="8" rx="4" fill={line} />
          <rect x="104" y="4" width={150 * v} height="8" rx="4" fill={color} />
          <circle cx={104 + 150 * v} cy="8" r="11" fill="#fff" stroke={color} strokeWidth="5" />
        </g>
      ))}
      <g transform="translate(372 62)">
        <rect width="376" height="326" rx="14" fill="#fff" />
        <text x="26" y="42" fill={ink} fontSize="21" fontWeight="600">Estimated insurance cost</text>
        <g transform="translate(0 58)">
          <path d="M26 6V244H352" stroke={ink} strokeWidth="2" />
          <path d="M32 222 344 50" stroke={color} strokeWidth="6" strokeLinecap="round" />
          {dots.map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="6.500" fill={color} fillOpacity=".38" />
          ))}
        </g>
      </g>
    </>
  )
}

function Blog({ color }: { color: string }) {
  return (
    <>
      <rect width="232" height="450" fill={ink} />
      <text x="34" y="62" fill="#f2ede5" fontSize="21" fontWeight="600">Posts</text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(20 ${88 + i * 80})`}>
          <rect width="192" height="66" rx="9" fill={i === 0 ? color : '#29252e'} />
          <rect x="16" y="20" width={[134, 112, 146, 98][i]} height="9" rx="4.500" fill={i === 0 ? ink : '#8f8896'} />
          <rect x="16" y="39" width={[84, 62, 74, 90][i]} height="7" rx="3.500" fill={i === 0 ? ink : '#5c5563'} fillOpacity={i === 0 ? 0.6 : 1} />
        </g>
      ))}
      <rect x="632" y="34" width="124" height="44" rx="22" fill={color} />
      <text x="694" y="63" fill={ink} fontSize="19" fontWeight="600" textAnchor="middle">Publish</text>
      <rect x="280" y="112" width="396" height="25" rx="6" fill={ink} />
      <rect x="280" y="149" width="270" height="25" rx="6" fill={ink} />
      <rect x="560" y="144" width="3.500" height="35" fill={color} />
      <Lines x={280} y={208} widths={[462, 438, 470, 412]} gap={25} />
      <Lines x={280} y={326} widths={[452, 474, 300]} gap={25} />
    </>
  )
}
