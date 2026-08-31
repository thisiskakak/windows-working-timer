// Provides root application component with theme provider, CSS baseline, and routing

import CssBaseline from '@mui/material/CssBaseline'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { routes } from 'routes'

import { ThemeProvider } from './theme/ThemeProvider'

// Main root component rendering theme provider and route configuration
const App = () => {
  return (
    <ThemeProvider>
      <CssBaseline />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          {routes.map(({ path, component: Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App

