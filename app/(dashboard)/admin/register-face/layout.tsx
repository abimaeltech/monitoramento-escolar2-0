import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Cadastrar Face | Monitoramento Escolar",
  description: "Cadastro de face biométrica para alunos",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  },
}

export default function RegisterFaceLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
