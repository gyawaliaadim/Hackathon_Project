"use client";

import { useState } from "react";
import type { Scan } from "@/lib/api";
import Hero from "@/components/home/Hero";
import ScanSection from "@/components/home/ScanSection";
import AssistantSection from "@/components/home/AssistantSection";
import Explore from "@/components/home/Explore";

const Home = () => {
  return (
    <main>
      <Hero />
      <Explore />
    </main>
  );
};

export default Home;
