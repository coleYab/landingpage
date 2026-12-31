"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import menu_data from "./menu-data";

const NavMenu = () => {
  const pathname = usePathname();

  return (
    <ul className="d-flex justify-content-center align-items-center flex-nowrap mb-0">
      {menu_data.map((menu_item, i) => {
        const isActive =
          pathname === menu_item.link ||
          (menu_item.link !== "/" && pathname?.startsWith(menu_item.link + "/")) ||
          (menu_item.title === "Services" && pathname?.startsWith("/service"));

        return (
          <li key={i} style={{ whiteSpace: "nowrap" }}>
            <Link
              href={menu_item.link}
              className={isActive ? "axonova-nav-link-active" : undefined}
              style={{
                whiteSpace: "nowrap",
                fontSize: "14px",
                fontWeight: 500,
                height: "68px",
                display: "inline-flex",
                alignItems: "center",
                padding: "0 2px",
              }}
            >
              {menu_item.title}
            </Link>
            {menu_item.has_dropdown && (
              <ul className="submenu">
                {menu_item.sub_menus.map((sub_menu, idx) => (
                  <li key={idx}>
                    <Link href={sub_menu.link}>{sub_menu.title}</Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
};

export default NavMenu;
