"use client";
import React from "react";
import Link from "next/link";
import { useNavigation } from "@/store/NavigationContext";

const Footer = () => {
  const { navigate } = useNavigation();
  return (
    <footer className="flex w-full text-black dark:text-white mt-5  border-t-gray-700 border-t-2">
      <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
        <div className="sm:flex sm:items-center sm:justify-between">
          <div className="">
            <div className="flex gap-2">
              <span className=" text-black dark:text-white sm:text-center">
                © 2026
              </span>
              <span
                onClick={() => navigate("/")}
                className="hover:underline cursor-pointer"
              >
                Kheti Lens
              </span>
            </div>

            <span>All Rights Reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
