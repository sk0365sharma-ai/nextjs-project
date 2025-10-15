import * as React from "react";
import Head from "next/head";
import { CssBaseline } from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { AuthProvider } from "../lib/auth";

const theme = createTheme();

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head><meta name="viewport" content="initial-scale=1, width=device-width" /></Head>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AuthProvider>
          <Component {...pageProps} />
        </AuthProvider>
      </ThemeProvider>
    </>
  );
}
