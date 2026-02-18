"use client";

import { useEffect } from "react";
import { trackViewContent } from "@/lib/meta-tracking";

export default function MetaViewContent() {
  useEffect(() => {
    trackViewContent();
  }, []);

  return null;
}
