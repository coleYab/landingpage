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
              style={{
                whiteSpace: "nowrap",
                fontSize: "14px",
                padding: "24px 2px",
                ...(isActive
                  ? {
                      color: "#0b3937",
                      fontWeight: 700,
                      borderBottom: "2px solid #80bb4c",
                    }
                  : {}),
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
