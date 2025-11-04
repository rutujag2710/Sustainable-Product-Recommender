import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Mock framer-motion to avoid issues in tests
vi.mock('framer-motion', () => ({
  motion: {
    div: 'div',
    header: 'header',
    input: 'input',
    button: 'button',
    img: 'img',
    span: 'span',
    p: 'p',
    form: 'form',
  },
  AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
}))

// Mock React Router
vi.mock('react-router-dom', () => ({
  Link: vi.fn(({ children }) => children),
  useLocation: () => ({ pathname: '/' }),
  useNavigate: () => vi.fn(),
  useParams: () => ({}),
}))