"use client";
import { Download } from "lucide-react";
import { Button, type ButtonProps } from "./button";
import { downloadText } from "@/lib/download";

type Props = Omit<ButtonProps, "onClick"> & {
  filename: string;
  text: string;
  mime?: string;
};

export function DownloadButton({
  filename,
  text,
  mime,
  children,
  ...props
}: Props) {
  return (
    <Button onClick={() => downloadText(filename, text, mime)} {...props}>
      <Download aria-hidden />
      {children ?? filename}
    </Button>
  );
}
