import "./globals.css";
import { TareasProvider } from "./components/TareasProvider";
export const metadata={title:"Mis Tareas | Organiza tu día",description:"Una lista sencilla para organizar tus tareas."};
export default function RootLayout({children}){return <html lang="es"><body><TareasProvider>{children}</TareasProvider></body></html>}
