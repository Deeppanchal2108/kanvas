import { Github, Twitter, QrCode } from "lucide-react"
import Link from "next/link"

function Footer() {
    return (
        <footer className="mt-16 w-full border-t font-main text-foreground">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

                <div className="grid mx-auto ml-10 sm:ml-18 md:ml-25 lg:ml-40 grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">


                    <div>
                        <h2 className="mb-2 text-2xl font-bold tracking-tight">
                            Kanvas
                        </h2>
                        <p className="mb-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                            A shared canvas for ideas that move.
                        </p>
                        <p className="text-xs text-muted-foreground">
                            © 2026 Kanvas. All rights reserved.
                        </p>
                    </div>
                    <div>
                        <h3 className="mb-4 text-lg font-semibold font-main">
                            Explore
                        </h3>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><Link href="/dashboard">Sketch Ideas</Link></li>
                            <li><Link href="/dashboard/join">Collaborate Live</Link></li>
                            <li><Link href="/dashboard/all">Projects</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-4 text-lg font-semibold font-main">
                            Connect
                        </h3>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li className="flex items-center gap-2">
                                <Github size={16} />
                                <Link href="https://github.com/Deeppanchal2108">GitHub</Link>
                            </li>
                            <li className="flex items-center gap-2">
                                <Twitter size={16} />
                                <Link href="https://x.com/deepp2108">X</Link>
                            </li>
                            <li className="flex items-center gap-2">
                                <QrCode size={16} />
                                <Link href="https://deep-portfolio-alpha.vercel.app/">Website</Link>
                            </li>
                        </ul>
                    </div>

                </div>
            </div>
        </footer>
    )
}

export default Footer
