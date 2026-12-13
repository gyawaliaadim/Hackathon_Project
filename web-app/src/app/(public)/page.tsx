"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { useNavigation } from "@/store/NavigationContext";
import Image from "next/image";

const Home = () => {
  const { navigate } = useNavigation();

  return (
    <div>
      Home
    </div>
  );
};

export default Home;