import { APP_NAME } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";
import Menu from "./Menu";
import Search from "./Search";
import { Button } from "@/components/ui/button";
import { MenuIcon } from "lucide-react";
import data from "@/lib/data";

export default function Header() {
  return (
    <header className="bg-black text-white">
      {/* TOP BAR */}
      <div className="px-2">
        <div className="flex items-center justify-between">
          {/* LOGO */}
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center header-button font-extrabold text-2xl m-1"
            >
              <Image
                src="/icons/logo.svg"
                width={40}
                height={40}
                alt={`${APP_NAME} Logo`}
                priority
              />
              <span className="ml-1">{APP_NAME}</span>
            </Link>
          </div>

          {/* SEARCH DESKTOP */}
          <div className="hidden md:block flex-1 max-w-xl">
            <Search />
          </div>

          {/* USER MENU */}
          <Menu />
        </div>

        {/* SEARCH MOBILE */}
        <div className="block md:hidden py-2">
          <Search />
        </div>
      </div>

      {/* BOTTOM MENU */}
      <div className="flex items-center gap-2 px-3 bg-gray-800">
        <Button
          variant="ghost"
          className="dark header-button flex items-center gap-1 text-base [&_svg]:size-6"
        >
          <MenuIcon />
        </Button>

        <div className="flex items-center flex-wrap gap-3 overflow-hidden max-h-[42px]">
          {data.HeaderMenus.map((menu) => (
            <Link
              key={menu.href}
              href={menu.href}
              className="header-button p-2"
            >
              {menu.name}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
