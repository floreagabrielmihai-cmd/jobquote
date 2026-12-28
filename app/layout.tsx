import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/Sidebar';
export const metadata: Metadata = {title:'JobQuote — Contractor estimates made simple',description:'Create professional job estimates in minutes.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><div className="shell"><Sidebar/>{children}</div></body></html>}
