import { Plus_Jakarta_Sans } from 'next/font/google'
import styles from './blog.module.css'

// Same typeface as /seo/dubai-packages/: one variable file covers weights 400-800.
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jakarta',
})

export default function BlogLayout({ children }) {
  return <div className={`${jakarta.variable} ${styles.page}`}>{children}</div>
}
