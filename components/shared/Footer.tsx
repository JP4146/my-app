'use client'

import { ChevronUp } from "lucide-react"
import { Button } from "../ui/button"
import { APP_NAME } from "@/lib/constants"
import Link from "next/link"

export default function Footer() {
    return (
        <footer className="bg-black text-white underline-link">
            <div className="w-full">
                <Button
                    variant="ghost"
                    className="bg-gray-800 w-full rounded-none"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                
                >
                    <ChevronUp className="mr-2 h-4 w-4" />
                    Back to top
                </Button>
            </div>
            <div className="p-4">
                <div className="flex justify-center gap-3 text-sm">
                    <Link href="/pages/conditions-of-use">Conditions of Use</Link>
                    <Link href="/pages/privacy-policy">Privacy Notice</Link>
                    <Link href="/pages/help">Help</Link>
                </div>
                <div className="flex justify-center text-sm">
                    <p> © 2025-2026, {APP_NAME}, Inc. or is afiliated company. </p>
                </div>
                <div className="mt8 flex justify-center text-sm text-gray-400">
                    123, Main Street, Anytown, CA, Zip 12345 || Phone: (123) 456-7890
                </div>
            </div>
        </footer>
    )

}
