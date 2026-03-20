"use client";

import { ConfigProvider } from "antd";

// Match HLPRZ brand green (brand-600)
const brandPrimary = "#257a4d";

export function AntdProvider({ children }: { children: React.ReactNode }) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: brandPrimary,
          borderRadius: 8,
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
}
