"use client";
import Dropdown from "./Dropdown";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/redux/store";
import { useSelector } from "react-redux";
import { selectTotalPrice } from "@/redux/features/cart-slice";
import { useCartModalContext } from "@/app/context/CartSidebarModalContext";
import Image from "next/image";
import { jwtDecode } from "jwt-decode";
import CountyDropdown from "@/components/CountyDropdown";
import ProductsMegaMenu from "./ProductsMegaMenu";
import ServicesMegaMenu from "./ServicesMegaMenu";

interface HeaderProps {
  productCategories: any[];
  serviceCategories: any[];
}

const Header = ({ productCategories, serviceCategories }: HeaderProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [stickyMenu, setStickyMenu] = useState(false);
  const [navigationOpen, setNavigationOpen] = useState(false);

  const [user, setUser] = useState(null);
  const { openCartModal } = useCartModalContext();
  const router = useRouter();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showProductsMenu, setShowProductsMenu] = useState(false);
  const [showServicesMenu, setShowServicesMenu] = useState(false);
  const [selectedCounty, setSelectedCounty] = useState<number | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const productsMenuRef = useRef<HTMLLIElement>(null);
  const servicesMenuRef = useRef<HTMLLIElement>(null);
  const megaMenuContainerRef = useRef<HTMLDivElement>(null);

  const product = useAppSelector((state) => state.cartReducer.items);
  const totalPrice = useSelector(selectTotalPrice);

  const updateUserFromToken = () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUser(decoded);
      } catch (error) {
        console.error("Error decoding token:", error);
        setUser(null);
      }
    } else {
      setUser(null);
    }
  };

  // Initial load
  useEffect(() => {
    updateUserFromToken();
  }, []);

  // Listen for token changes
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'token') {
        updateUserFromToken();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Listen for custom token change event
  useEffect(() => {
    const handleTokenChange = () => {
      updateUserFromToken();
    };

    window.addEventListener('tokenChange', handleTokenChange);
    return () => window.removeEventListener('tokenChange', handleTokenChange);
  }, []);

  const handleOpenCartModal = () => {
    openCartModal();
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const countyParam = selectedCounty ? `&county_id=${selectedCounty}` : '';
      router.push(`/products?query=${encodeURIComponent(searchQuery.trim())}${countyParam}`);
    }
  };

  const handleCountySelect = (countyId: number | null) => {
    setSelectedCounty(countyId);
  };

  // Sticky menu
  const handleStickyMenu = () => {
    if (window.scrollY >= 80) {
      setStickyMenu(true);
    } else {
      setStickyMenu(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleStickyMenu);
  });

  // The county fetching is now handled by the CountyDropdown component

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown]);

  // Close mega menus when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      const isClickInsideProductsButton = productsMenuRef.current?.contains(target);
      const isClickInsideServicesButton = servicesMenuRef.current?.contains(target);
      const isClickInsideContainer = megaMenuContainerRef.current?.contains(target);

      if (!isClickInsideProductsButton && !isClickInsideServicesButton && !isClickInsideContainer) {
        setShowProductsMenu(false);
        setShowServicesMenu(false);
      }
    }
    if (showProductsMenu || showServicesMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showProductsMenu, showServicesMenu]);

  return (
    <header
      className={`fixed left-0 top-0 w-full z-9999 bg-white transition-all ease-in-out duration-300 ${stickyMenu && "shadow"
        }`} style={{ background: '#d2d2da' }}
    >
      <div className="max-w-[1440px] mx-auto px-2 sm:px-7.5 xl:px-0">

        {/* <!-- header top start --> */}
        <div
          className={`flex flex-col lg:flex-row gap-5 items-end lg:items-center xl:justify-between ease-out duration-200 ${stickyMenu ? "py-4" : "py-6"
            }`}
        >
          {/* <!-- header top left --> */}
          <div className="xl:w-auto w-full flex flex-col md:flex-row md:items-center gap-2 md:gap-5">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center md:justify-start w-full md:w-auto mb-2 md:mb-0">

              <Link className="flex-shrink-0" href="/">
                <Image
                  src="/images/logo/chapchaplogored.png"
                  alt="Logo"
                  width={175}
                  height={20}
                />
              </Link>
            </div>
            {/* Search row: dropdown + search, always side-by-side */}
            <div className="w-full">
              <form onSubmit={handleSearch}>
                <div className="flex flex-row items-stretch w-full gap-2">
                  {/* County Dropdown */}
                  <div className="flex-shrink-0">
                    <CountyDropdown
                      selectedCounty={selectedCounty}
                      onSelectCounty={handleCountySelect}
                    />
                  </div>
                  {/* Search Input */}
                  <div className="relative flex-1">
                    {/* <!-- divider --> */}
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 inline-block w-px h-5.5 bg-gray-4 md:block hidden"></span>
                    <input
                      onChange={(e) => setSearchQuery(e.target.value)}
                      value={searchQuery}
                      type="search"
                      name="search"
                      id="search"
                      placeholder="I am shopping for..."
                      autoComplete="off"
                      className="custom-search w-full rounded-r-full bg-gray-1 !border-l-0 border border-gray-3 py-2.5 pl-4 pr-10 outline-none ease-in duration-200"
                    />

                    <button
                      type="submit"
                      id="search-btn"
                      aria-label="Search"
                      className="flex items-center justify-center absolute right-3 top-1/2 -translate-y-1/2 ease-in duration-200 hover:text-orange"
                    >
                      <svg
                        className="fill-current"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M17.2687 15.6656L12.6281 11.8969C14.5406 9.28123 14.3437 5.5406 11.9531 3.1781C10.6875 1.91248 8.99995 1.20935 7.19995 1.20935C5.39995 1.20935 3.71245 1.91248 2.44683 3.1781C-0.168799 5.79373 -0.168799 10.0687 2.44683 12.6844C3.71245 13.95 5.39995 14.6531 7.19995 14.6531C8.91558 14.6531 10.5187 14.0062 11.7843 12.8531L16.4812 16.65C16.5937 16.7344 16.7343 16.7906 16.875 16.7906C17.0718 16.7906 17.2406 16.7062 17.3531 16.5656C17.5781 16.2844 17.55 15.8906 17.2687 15.6656ZM7.19995 13.3875C5.73745 13.3875 4.38745 12.825 3.34683 11.7844C1.20933 9.64685 1.20933 6.18748 3.34683 4.0781C4.38745 3.03748 5.73745 2.47498 7.19995 2.47498C8.66245 2.47498 10.0125 3.03748 11.0531 4.0781C13.1906 6.2156 13.1906 9.67498 11.0531 11.7844C10.0406 12.825 8.66245 13.3875 7.19995 13.3875Z"
                          fill=""
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* <!-- header top right --> */}
          <div className="flex w-full lg:w-auto items-center justify-end gap-4.5">
            {/* <!-- divider --> */}
            <span className="hidden xl:block w-px h-7.5 bg-gray-4"></span>

            {/* Merchant Button - Always visible */}
            <a
              href={`${process.env.NEXT_PUBLIC_MERCHANT_URL}/merchant/auth/signup`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-white text-red rounded-full hover:bg-gray-100 transition-all shadow-md hover:shadow-lg"
            >

              <div >
                <p className="font-medium text-custom-sm">
                  Merchants
                </p>
              </div>
            </a>

            <div className="flex w-full lg:w-auto justify-end items-center gap-5">
              <div className="flex items-center gap-5">
                <Link href="/wishlist" className="flex items-center gap-2.5">
                  <svg
                    className="fill-current"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5.97441 12.6073L6.43872 12.0183L5.97441 12.6073ZM7.99992 3.66709L7.45955 4.18719C7.60094 4.33408 7.79604 4.41709 7.99992 4.41709C8.2038 4.41709 8.3989 4.33408 8.54028 4.18719L7.99992 3.66709ZM10.0254 12.6073L10.4897 13.1962L10.0254 12.6073ZM6.43872 12.0183C5.41345 11.21 4.33627 10.4524 3.47904 9.48717C2.64752 8.55085 2.08325 7.47831 2.08325 6.0914H0.583252C0.583252 7.94644 1.3588 9.35867 2.35747 10.4832C3.33043 11.5788 4.57383 12.4582 5.51009 13.1962L6.43872 12.0183ZM2.08325 6.0914C2.08325 4.75102 2.84027 3.63995 3.85342 3.17683C4.81929 2.73533 6.15155 2.82823 7.45955 4.18719L8.54028 3.14699C6.84839 1.38917 4.84732 1.07324 3.22983 1.8126C1.65962 2.53035 0.583252 4.18982 0.583252 6.0914H2.08325ZM5.51009 13.1962C5.84928 13.4636 6.22932 13.7618 6.61834 13.9891C7.00711 14.2163 7.47619 14.4167 7.99992 14.4167V12.9167C7.85698 12.9167 7.65939 12.8601 7.37512 12.694C7.0911 12.5281 6.79171 12.2965 6.43872 12.0183L5.51009 13.1962ZM10.4897 13.1962C11.426 12.4582 12.6694 11.5788 13.6424 10.4832C14.641 9.35867 15.4166 7.94644 15.4166 6.0914H13.9166C13.9166 7.47831 13.3523 8.55085 12.5208 9.48717C11.6636 10.4524 10.5864 11.21 9.56112 12.0183L10.4897 13.1962ZM15.4166 6.0914C15.4166 4.18982 14.3402 2.53035 12.77 1.8126C11.1525 1.07324 9.15145 1.38917 7.45955 3.14699L8.54028 4.18719C9.84828 2.82823 11.1805 2.73533 12.1464 3.17683C13.1596 3.63995 13.9166 4.75102 13.9166 6.0914H15.4166ZM9.56112 12.0183C9.20813 12.2965 8.90874 12.5281 8.62471 12.694C8.34044 12.8601 8.14285 12.9167 7.99992 12.9167V14.4167C8.52365 14.4167 8.99273 14.2163 9.3815 13.9891C9.77052 13.7618 10.1506 13.4636 10.4897 13.1962L9.56112 12.0183Z"
                      fill="#FFFFFF"
                    />
                  </svg>
                  <div className="hidden sm:block">
                    <p className="font-medium text-custom-sm text-red">
                      WishList
                    </p>
                  </div>
                </Link>
                <button
                  onClick={handleOpenCartModal}
                  className="flex items-center gap-2.5 pr-8"
                >
                  <span className="inline-block relative">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M1.29266 2.7512C1.43005 2.36044 1.8582 2.15503 2.24896 2.29242L2.55036 2.39838C3.16689 2.61511 3.69052 2.79919 4.10261 3.00139C4.54324 3.21759 4.92109 3.48393 5.20527 3.89979C5.48725 4.31243 5.60367 4.76515 5.6574 5.26153C5.66124 5.29706 5.6648 5.33321 5.66809 5.36996L17.1203 5.36996C17.9389 5.36995 18.7735 5.36993 19.4606 5.44674C19.8103 5.48584 20.1569 5.54814 20.4634 5.65583C20.7639 5.76141 21.0942 5.93432 21.3292 6.23974C21.711 6.73613 21.7777 7.31414 21.7416 7.90034C21.7071 8.45845 21.5686 9.15234 21.4039 9.97723L21.3935 10.0295L21.3925 10.0341L20.8836 12.5033C20.7339 13.2298 20.6079 13.841 20.4455 14.3231C20.2731 14.8346 20.0341 15.2842 19.6076 15.6318C19.1811 15.9793 18.6925 16.1226 18.1568 16.1882C17.6518 16.25 17.0278 16.25 16.2862 16.25L10.8804 16.25C9.53464 16.25 8.44479 16.25 7.58656 16.1283C6.69032 16.0012 5.93752 15.7285 5.34366 15.1022C4.79742 14.526 4.50529 13.9144 4.35897 13.0601C4.22191 12.2598 4.20828 11.2125 4.20828 9.75996V7.03832C4.20828 6.29837 4.20726 5.80316 4.16611 5.42295C4.12678 5.0596 4.05708 4.87818 3.96682 4.74609C3.87876 4.61723 3.74509 4.4968 3.44186 4.34802C3.11902 4.18961 2.68026 4.03406 2.01266 3.79934L1.75145 3.7075C1.36068 3.57012 1.15527 3.14197 1.29266 2.7512ZM5.70828 6.86996L5.70828 9.75996C5.70828 11.249 5.72628 12.1578 5.83744 12.8068C5.93933 13.4018 6.11202 13.7324 6.43219 14.0701C6.70473 14.3576 7.08235 14.5418 7.79716 14.6432C8.53783 14.7482 9.5209 14.75 10.9377 14.75H16.2406C17.0399 14.75 17.5714 14.7487 17.9746 14.6993C18.3573 14.6525 18.5348 14.571 18.66 14.469C18.7853 14.3669 18.9009 14.2095 19.024 13.8441C19.1537 13.4592 19.2623 12.9389 19.4237 12.156L19.9225 9.73591L19.9229 9.73369C20.1005 8.84376 20.217 8.2515 20.2444 7.80793C20.2704 7.38648 20.2043 7.23927 20.1429 7.15786C20.1367 7.15259 20.0931 7.11565 19.9661 7.07101C19.8107 7.01639 19.5895 6.97049 19.2939 6.93745C18.6991 6.87096 17.9454 6.86996 17.089 6.86996H5.70828Z"
                        fill="#FFFFFF"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M5.2502 19.5C5.2502 20.7426 6.25756 21.75 7.5002 21.75C8.74285 21.75 9.7502 20.7426 9.7502 19.5C9.7502 18.2573 8.74285 17.25 7.5002 17.25C6.25756 17.25 5.2502 18.2573 5.2502 19.5ZM7.5002 20.25C7.08599 20.25 6.7502 19.9142 6.7502 19.5C6.7502 19.0857 7.08599 18.75 7.5002 18.75C7.91442 18.75 8.2502 19.0857 8.2502 19.5C8.2502 19.9142 7.91442 20.25 7.5002 20.25Z"
                        fill="#FFFFFF"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M14.25 19.5001C14.25 20.7427 15.2574 21.7501 16.5 21.7501C17.7426 21.7501 18.75 20.7427 18.75 19.5001C18.75 18.2574 17.7426 17.2501 16.5 17.2501C15.2574 17.2501 14.25 18.2574 14.25 19.5001ZM16.5 20.2501C16.0858 20.2501 15.75 19.9143 15.75 19.5001C15.75 19.0859 16.0858 18.7501 16.5 18.7501C16.9142 18.7501 17.25 19.0859 17.25 19.5001C17.25 19.9143 16.9142 20.2501 16.5 20.2501Z"
                        fill="#FFFFFF"
                      />
                    </svg>

                    <span className="flex items-center justify-center font-medium text-2xs absolute -right-2 -top-2.5 bg-red w-4.5 h-4.5 rounded-full text-white">
                      {product.length}
                    </span>
                  </span>

                  <div className="hidden sm:block">
                    <span className="block text-2xs text-red uppercase">
                      cart
                    </span>
                    <p className="font-medium text-custom-sm text-red">
                      KES {Number(totalPrice).toFixed(2)}
                    </p>
                  </div>
                </button>
                {/* Replace user/email display with icon and dropdown */}
                {user ? (
                  <div className="relative mr-4" ref={dropdownRef}>
                    <button
                      onClick={() => setShowDropdown(!showDropdown)}
                      className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-2 hover:bg-gray-3 focus:outline-none"
                      aria-label="User menu"
                    >
                      <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <circle cx="12" cy="8" r="4" fill="#222" />
                        <path d="M4 20c0-2.21 3.582-4 8-4s8 1.79 8 4" fill="#222" />
                      </svg>
                    </button>
                    {showDropdown && (
                      <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg z-10 py-2">
                        <div className="px-4 py-2 text-sm text-gray-700 border-b">{user.email || user.username}</div>
                        <button
                          onClick={() => {

                            router.push('/orders');
                          }}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-red hover:text-white"
                        >
                          Orders
                        </button>
                        <button
                          onClick={() => {
                            localStorage.removeItem('token');
                            setUser(null);
                            setShowDropdown(false);
                            router.push('/');
                          }}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-red hover:text-white"
                        >
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="relative mr-4" ref={dropdownRef}>
                    <button
                      onClick={() => setShowDropdown(!showDropdown)}
                      className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-2 hover:bg-gray-3 focus:outline-none"
                      aria-label="User menu"
                    >
                      <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <circle cx="12" cy="8" r="4" fill="#222" />
                        <path d="M4 20c0-2.21 3.582-4 8-4s8 1.79 8 4" fill="#222" />
                      </svg>
                    </button>
                    {showDropdown && (
                      <div className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg z-10 py-2">
                        <button
                          onClick={() => {
                            setShowDropdown(false);
                            router.push('/signin');
                          }}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-red hover:text-white"
                        >
                          Login
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        {/* <!-- header top end --> */}
      </div>
      <div className="border-t border-gray-3">
        <div className="max-w-[1170px] mx-auto px-4 sm:px-7.5 xl:px-0">
          <div className="flex items-center justify-between">
            {/* <!--=== Main Nav Start ===--> */}
            <div
              className={`w-[288px] absolute right-4 top-full lg:static lg:w-auto h-0 lg:h-auto invisible lg:visible lg:flex items-center justify-between ${navigationOpen &&
                `!visible bg-white shadow-lg border border-gray-3 !h-auto max-h-[400px] overflow-y-scroll rounded-md p-5`
                }`}
            >


              {/* <!-- Main Nav Start --> */}
              <nav>
                <ul className="flex lg:items-center flex-col lg:flex-row gap-5 lg:gap-6">
                  <li className="group relative before:w-0 before:h-[3px] before:bg-orange before:absolute before:left-0 before:top-0 before:rounded-b-[3px] before:ease-out before:duration-200 hover:before:w-full ">
                    <Link
                      href="/"
                      className={`hover:text-orange text-custom-sm font-medium text-dark flex ${stickyMenu ? "xl:py-4" : "xl:py-4"
                        }`}
                    >
                      Home
                    </Link>
                  </li>

                  <li className="group relative before:w-0 before:h-[3px] before:bg-orange before:absolute before:left-0 before:top-0 before:rounded-b-[3px] before:ease-out before:duration-200 hover:before:w-full " ref={productsMenuRef}>
                    <button
                      onClick={() => {
                        setShowProductsMenu(!showProductsMenu);
                        setShowServicesMenu(false);
                      }}
                      className={`hover:text-orange text-custom-sm font-medium text-dark flex items-center gap-1 ${stickyMenu ? "xl:py-4" : "xl:py-4"
                        }`}
                    >
                      Products
                      <svg
                        className={`transition-transform duration-200 ${showProductsMenu ? "rotate-180" : ""}`}
                        width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    {/* Mega Menu implementation will be outside of this li */}
                  </li>

                  <li className="group relative before:w-0 before:h-[3px] before:bg-orange before:absolute before:left-0 before:top-0 before:rounded-b-[3px] before:ease-out before:duration-200 hover:before:w-full " ref={servicesMenuRef}>
                    <button
                      onClick={() => {
                        setShowServicesMenu(!showServicesMenu);
                        setShowProductsMenu(false);
                      }}
                      className={`hover:text-orange text-custom-sm font-medium text-dark flex items-center gap-1 ${stickyMenu ? "xl:py-4" : "xl:py-4"
                        }`}
                    >
                      Services
                      <svg
                        className={`transition-transform duration-200 ${showServicesMenu ? "rotate-180" : ""}`}
                        width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    {/* Mega Menu implementation will be outside of this li */}
                  </li>



                  <li className="mt-2 lg:mt-0">
                    <Link
                      href="#"
                      className="inline-flex items-center justify-center bg-orange text-white px-5 py-2 rounded-full text-custom-sm font-semibold hover:bg-opacity-90 transition-all duration-300 shadow-md"
                    >
                      Offers
                    </Link>
                  </li>


                </ul>
              </nav>
              {/* //   <!-- Main Nav End --> */}
            </div>
            {/* // <!--=== Main Nav End ===--> */}


          </div>
        </div>
      </div>
      {(showProductsMenu || showServicesMenu) && (
        <div
          ref={megaMenuContainerRef}
          className="absolute top-full left-1/2 -translate-x-1/2 w-full max-w-[1170px] bg-white shadow-2xl z-999 border border-gray-3 rounded-b-xl overflow-hidden animate-fadeIn"
        >
          {showProductsMenu && <ProductsMegaMenu closeMenu={() => setShowProductsMenu(false)} categories={productCategories} />}
          {showServicesMenu && <ServicesMegaMenu closeMenu={() => setShowServicesMenu(false)} categories={serviceCategories} />}
        </div>
      )}
    </header>
  );
};

export default Header;
