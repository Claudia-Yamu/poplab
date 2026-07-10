"use client";

export default function Header() {
  return (
    <div className="h-14 border-b flex items-center justify-between px-6">
      <div className="font-medium">Welcome back 👋</div>
      <div className="text-sm text-muted-foreground">
        PopLab Training System
      </div>
    </div>
  );
}