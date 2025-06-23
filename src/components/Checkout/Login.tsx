import React, { useEffect, useState } from "react";
import Link from "next/link";

const Login = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Only run on client
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      setShow(!token);
    }
    // Listen for token changes (e.g., login/logout elsewhere)
    const handleTokenChange = () => {
      const token = localStorage.getItem("token");
      setShow(!token);
    };
    window.addEventListener("tokenChange", handleTokenChange);
    window.addEventListener("storage", handleTokenChange);
    return () => {
      window.removeEventListener("tokenChange", handleTokenChange);
      window.removeEventListener("storage", handleTokenChange);
    };
  }, []);

  if (!show) return null;

  return (
    <div className="bg-white shadow-1 rounded-[10px]">
      <Link href="/signin" legacyBehavior>
        <a className="cursor-pointer flex items-center gap-0.5 py-5 px-5.5">
          Returning customer?
          <span className="flex items-center gap-2.5 pl-1 font-medium text-dark">
            Click here to login
            <svg
              className="fill-current ease-out duration-200"
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M4.06103 7.80259C4.30813 7.51431 4.74215 7.48092 5.03044 7.72802L10.9997 12.8445L16.9689 7.72802C17.2572 7.48092 17.6912 7.51431 17.9383 7.80259C18.1854 8.09088 18.1521 8.5249 17.8638 8.772L11.4471 14.272C11.1896 14.4927 10.8097 14.4927 10.5523 14.272L4.1356 8.772C3.84731 8.5249 3.81393 8.09088 4.06103 7.80259Z"
                fill=""
              />
            </svg>
          </span>
        </a>
      </Link>
    </div>
  );
};

export default Login;
