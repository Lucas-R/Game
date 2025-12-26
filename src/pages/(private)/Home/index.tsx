import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(private)/Home/')({
  component: RouteComponent,
})

function RouteComponent() {
    return (
        <div className="w-full h-screen bg-[url(/bg.jpg)] bg-cover bg-bottom">

        </div>
    )
}