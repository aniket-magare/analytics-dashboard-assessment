// src/components/Layout.js
import React from "react";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      
      {/* Header */}
      <header className="bg-white shadow-sm p-4">
        <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
      </header>
      
      {/* Main area */}
      <div className="flex flex-1">
        {/* Content fills full width now */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
