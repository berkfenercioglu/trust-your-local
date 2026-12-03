"use client";

import React from "react";

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export default class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || "Beklenmeyen bir hata oluştu.",
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("Trust Your Local UI error:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-[#FAF8F5] px-6 text-center text-[#14212E]">
          <img
            src="/images/logo.png"
            alt="Trust Your Local"
            className="h-14 w-auto object-contain mb-5"
          />
          <h1 className="text-lg font-bold">Bir ekran hatası oluştu</h1>
          <p className="mt-2 max-w-sm text-xs text-slate-600 leading-relaxed">
            Uygulama geçici bir sorunla karşılaştı. Sayfayı yenileyerek kaldığın
            yerden devam edebilirsin.
          </p>
          <button
            type="button"
            onClick={() => {
              this.setState({ hasError: false, errorMessage: "" });
              if (typeof window !== "undefined") {
                window.location.href = "/";
              }
            }}
            className="mt-5 rounded-2xl bg-[#D95D39] px-5 py-2.5 text-xs font-bold text-white shadow-sm cursor-pointer"
          >
            Ana Sayfaya Dön
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
