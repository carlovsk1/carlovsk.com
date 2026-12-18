import type { MDXComponents } from "mdx/types";
import Aside from "@/components/blog/Aside";
import Shot from "@/components/blog/Shot";
import { Frame } from "@/components/nudge/chrome";

const components: MDXComponents = { Shot, Aside, Frame };

export function useMDXComponents(): MDXComponents {
  return components;
}
