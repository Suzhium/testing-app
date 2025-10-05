import clsx from "clsx";
import { useAtom } from "jotai";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

import { tokenAtom } from "@/atoms";
import HomeIcon from "@/components/icons/home";
import HomeOrangeIcon from "@/components/icons/home-orange";
import ShowIf from "@/components/show-if";

import BookIcon from "@/components/icons/book";
import HeartPlusIcon from "@/components/icons/heart-plus";
import LabResearchIcon from "@/components/icons/lab-research";
import MenuIcon from "@/components/icons/menu";
import { PATH_HOME } from "@/constants";
import { env } from "@env";
import styles from "./styles.module.scss";

export const MobileNavigationBar = () => {
  const [token] = useAtom(tokenAtom);

  const navItems = [
    {
      text: "Home",
      icon: <HomeIcon />,
      iconActive: <HomeOrangeIcon />,
      route: `${env.VITE_SSR_URL}${PATH_HOME}`,
      showNavbar: true,
      isExternal: true,
    },
    {
      text: "Navigate",
      icon: <HeartPlusIcon />,
      iconActive: <HeartPlusIcon pathFill="#FE5D33" />,
      route: `${env.VITE_SSR_URL}/navigate`,
      showNavbar: true,
      isExternal: true,
    },
    {
      text: "Learn",
      icon: <BookIcon />,
      iconActive: <BookIcon pathFill="#FE5D33" />,
      route: `${env.VITE_SSR_URL}/learn`,
      showNavbar: true,
      isExternal: true,
    },
    {
      text: "Test",
      icon: <LabResearchIcon />,
      iconActive: <LabResearchIcon pathFill="#FE5D33" />,
      route: "/diagnostic-tests",
      showNavbar: true,
      isExternal: false,
    },
  ];

  if (token.role === "user") {
    // navItems.push({
    //   text: "Chat",
    //   icon: <ChatIcon />,
    //   iconActive: <ChatOrangeIcon />,
    //   route: "/chat",
    //   showNavbar: false,
    // });

    navItems.push({
      text: "Menu",
      icon: <MenuIcon />,
      iconActive: <MenuIcon />,
      route: `${env.VITE_SSR_URL}/accounts`,
      showNavbar: true,
      isExternal: true,
    });
  } else {
    navItems.push({
      text: "Menu",
      icon: <MenuIcon />,
      iconActive: <MenuIcon />,
      route: `${env.VITE_SSR_URL}/accounts`,
      showNavbar: true,
      isExternal: true,
    });
  }

  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const showNavbar =
    navItems
      .filter((item) => item.showNavbar)
      .map((item) => item.route)
      .includes(location.pathname) && !searchParams.get("section");

  return (
    <ShowIf condition={showNavbar}>
      <div className={styles.mobileNavbar}>
        {navItems.map((item) => (
          <div
            key={item.text}
            onClick={() => {
              if (item.isExternal) {
                window.location.href = item.route;
              } else {
                navigate(item.route);
              }
            }}
            className={clsx(item.route === location.pathname && styles.mobileNavbar__item_active, styles.mobileNavbar__item)}
          >
            <span style={{ lineHeight: 0 }}>{item.route === location.pathname ? item.iconActive : item.icon}</span>
            <span>{item.text}</span>
          </div>
        ))}
      </div>
    </ShowIf>
  );
};

export default MobileNavigationBar;
