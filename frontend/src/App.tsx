import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { SettingsProvider } from './components/SettingsContext'
import { LandingPage } from './pages/LandingPage'
import { ListingsPage } from './pages/ListingsPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PropertyDetailPage } from './pages/PropertyDetailPage'
import { BookingConfirmationPage, ViewingPage } from './pages/ViewingPage'

export default function App() {
  return (
    <SettingsProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<LandingPage />} />
            <Route path="listings" element={<ListingsPage />} />
            <Route path="properties/:id" element={<PropertyDetailPage />} />
            <Route path="viewing" element={<ViewingPage />} />
            <Route path="bookings/:ref" element={<BookingConfirmationPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SettingsProvider>
  )
}
