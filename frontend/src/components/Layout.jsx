import Sidebar from './Sidebar'
import Header from './Header'
import AnimatedBackground from './AnimatedBackground'

function Layout({ children }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <AnimatedBackground />
      <Header />
      <div className="relative z-10 flex h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}

export default Layout

