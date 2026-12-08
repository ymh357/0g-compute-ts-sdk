import { Providers } from "../../Providers"
import { DeprecationBanner } from "../shared/components/layout/DeprecationBanner"
import { Sidebar } from "../shared/components/layout/Sidebar"
import { Navbar } from "../shared/components/layout/Navbar"
import { Suspense } from "react"
import { LayoutContent } from "../shared/components/layout/LayoutContent"
import { Toaster } from "@/components/ui/toaster"

export interface RootLayoutViewProps {
  spaceGrotesk: import('next/dist/compiled/@next/font/dist/types').NextFontWithVariable
  geistMono: import('next/dist/compiled/@next/font/dist/types').NextFontWithVariable
  LayoutLoader: () => import('react').JSX.Element
  viewChildren: import('react').ReactNode
}

export function RootLayoutView({ spaceGrotesk, geistMono, LayoutLoader, viewChildren: children }: RootLayoutViewProps) {
  return (<html lang="en" className={`${spaceGrotesk.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        <Providers>
          <div className="flex min-h-screen w-full flex-col bg-background">
            <DeprecationBanner />
            <Sidebar />
            <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
              <Navbar />
              <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
                <Suspense fallback={<LayoutLoader />}>
                  <LayoutContent>{children}</LayoutContent>
                </Suspense>
              </main>
            </div>
          </div>
          <Toaster />
        </Providers>
      </body>
    </html>)
}
