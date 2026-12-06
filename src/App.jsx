import { useCallback } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Shell } from './components/layout/Shell'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useTheme } from './hooks/useTheme'
import { CategoryPage } from './pages/CategoryPage'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { ToolPage } from './pages/ToolPage'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [favourites, setFavourites] = useLocalStorage('toolnest-favourites', [])
  const [recentIds, setRecentIds] = useLocalStorage('toolnest-recent', [])

  const toggleFavourite = useCallback(
    (toolId) => {
      setFavourites((prev) =>
        prev.includes(toolId)
          ? prev.filter((id) => id !== toolId)
          : [toolId, ...prev]
      )
    },
    [setFavourites]
  )

  const recordRecent = useCallback(
    (toolId) => {
      setRecentIds((prev) => [toolId, ...prev.filter((id) => id !== toolId)].slice(0, 6))
    },
    [setRecentIds]
  )

  return (
    <BrowserRouter>
      <Shell theme={theme} onToggleTheme={toggleTheme}>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                favourites={favourites}
                recentIds={recentIds}
                onToggleFavourite={toggleFavourite}
              />
            }
          />
          <Route
            path="/category/:categoryId"
            element={
              <CategoryPage
                favourites={favourites}
                onToggleFavourite={toggleFavourite}
              />
            }
          />
          <Route
            path="/tool/:toolId"
            element={
              <ToolPage
                favourites={favourites}
                onToggleFavourite={toggleFavourite}
                onRecordRecent={recordRecent}
              />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Shell>
    </BrowserRouter>
  )
}
