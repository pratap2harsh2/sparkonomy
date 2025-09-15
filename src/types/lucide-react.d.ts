declare module 'lucide-react' {
  import { ComponentType, SVGProps } from 'react'
  
  export interface LucideProps extends SVGProps<SVGSVGElement> {
    size?: string | number
    color?: string
    strokeWidth?: string | number
  }
  
  export const ArrowLeft: ComponentType<LucideProps>
  export const Plus: ComponentType<LucideProps>
  export const Upload: ComponentType<LucideProps>
  export const Calendar: ComponentType<LucideProps>
  export const DollarSign: ComponentType<LucideProps>
  export const Clock: ComponentType<LucideProps>
  export const AlertTriangle: ComponentType<LucideProps>
  export const TrendingUp: ComponentType<LucideProps>
  export const User: ComponentType<LucideProps>
  export const ChevronDown: ComponentType<LucideProps>
  export const Bell: ComponentType<LucideProps>
  export const Crown: ComponentType<LucideProps>
}
