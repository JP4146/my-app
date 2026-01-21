import {ShoppingCartIcon, UserIcon } from 'lucide-react';
import Link from "next/link";

export default function Menu() {
    return (
        <div>
            <nav>
                <Link href='/cart' className="header-button">
                <UserIcon className="h-8 w-8"/>
                <span className="font-bold">Sign in</span>
                </Link>

                <Link href='/cart' className="header-button">
                <ShoppingCartIcon className="h-8 w-8"/>
                <span className="font-bold">Cart</span>
                </Link>
            </nav>

        </div>
    )
}
