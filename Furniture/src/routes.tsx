/* eslint-disable react-refresh/only-export-components */
import { createBrowserRouter } from "react-router";
import { lazy, Suspense } from "react";

import HomePage from "./pages/Home";
import AboutPage from "./pages/About";
import RootLayout from "./pages/RootLayout";
import Error from "./pages/Error";
import CartPage from "@/pages/products/Cart";
import ProductPage from "./pages/products/Product";
import ProductDetailPage from "./pages/products/ProductDetail";
import ProductRootLayout from "./pages/products/ProductRootLayout";
import LoginPage from "./pages/auth/Login";
import {
  confirmLoader,
  homeloader,
  loginLoader,
  otpLoader,
} from "./router/loader";
import {
  confirmAction,
  loginAction,
  logoutAction,
  otpAction,
  registerAction,
} from "./router/action";
import AuthRootLayout from "./pages/auth/AuthRootLayout";
import SignUpPage from "./pages/auth/SignUp";
import OtpPage from "@/pages/auth/Otp";
import ConfirmPasswordPage from "./pages/auth/ConfirmPassword";

// LAZY IMPORTS
const BlogPage = lazy(() => import("@/pages/blogs/Blog"));
const BlogDetailPage = lazy(() => import("@/pages/blogs/BlogDetail"));
const BlogRootLayout = lazy(() => import("@/pages/BlogRootLayout"));

// LOADING UI
const SuspenseFallback = () => <div className="text-center">Loading....</div>;

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: <Error />,
    HydrateFallback: SuspenseFallback,
    children: [
      {
        index: true,
        Component: HomePage,
        loader: homeloader,
      },
      {
        path: "about",
        Component: AboutPage,
      },
      {
        path: "cart",
        Component: CartPage,
      },
      {
        path: "blogs",
        element: (
          <Suspense fallback={<SuspenseFallback />}>
            <BlogRootLayout />
          </Suspense>
        ),
        children: [
          {
            index: true,
            Component: BlogPage,
          },
          {
            path: ":postId",
            Component: BlogDetailPage,
          },
        ],
      },
      {
        path: "products",
        Component: ProductRootLayout,
        children: [
          {
            index: true,
            Component: ProductPage,
          },
          {
            path: ":productId",
            Component: ProductDetailPage,
          },
        ],
      },
    ],
  },
  {
    path: "/login",
    Component: LoginPage,
    loader: loginLoader,
    action: loginAction,
    HydrateFallback: SuspenseFallback,
    errorElement: <Error />,
  },
  {
    path: "/sign-in",
    Component: LoginPage,
    loader: loginLoader,
    action: loginAction,
    HydrateFallback: SuspenseFallback,
    errorElement: <Error />,
  },
  {
    path: "/register",
    Component: AuthRootLayout,
    loader: loginLoader,
    HydrateFallback: SuspenseFallback,
    action: registerAction,
    errorElement: <Error />,
    children: [
      {
        index: true,
        Component: SignUpPage,
      },
      {
        path: "otp",
        Component: OtpPage,
        loader: otpLoader,
        action: otpAction,
      },
      {
        path: "confirm-password",
        Component: ConfirmPasswordPage,
        loader: confirmLoader,
        action: confirmAction,
      },
    ],
  },
  {
    path: "/logout",
    Component: LoginPage,
    loader: logoutAction,
    action: logoutAction,
    HydrateFallback: SuspenseFallback,
    errorElement: <Error />,
  },
]);
