import { createBrowserRouter, RouterProvider } from "react-router";
import { lazy, Suspense } from "react";
import { PublicRoutes, PrivateRoutes } from "./ProtectedRoutes";
import { useAuth } from "@/contextStore";
import DashBoardLayout from "@/layouts/DashboardLayout";
import ForgetPassword from "@/pages/forgotPassword/ForgetPassword";
import LazyLoader from "@/components/LazyLoader";

//render pages
const RootLayout = lazy(() => import("@/layouts/RootLayout"));
const Home = lazy(() => import("@/pages/home/Home"));
const ContactUs = lazy(() => import("@/pages/contact/ContactUs"));
const AuthLayout = lazy(() => import("@/layouts/AuthLayout"));
const Login = lazy(() => import("@/pages/login/Login"));
const SignUp = lazy(() => import("@/pages/signup/SignUp"));
const OnboardingLayout = lazy(() => import("@/layouts/OnboardingLayout"));
const PatientOnboard = lazy(() =>
  import("@/pages/patient-onboard/PatientOnboard")
);
const VerifyAccount = lazy(() =>
  import("@/pages/verify_account/VerifyAccount")
);

export default function AppRoutes() {
  const { accessToken, user } = useAuth();
  const routes = [
    {
      element: (
        <Suspense fallback={<LazyLoader />}>
          <PublicRoutes accessToken={accessToken}>
            <RootLayout />
          </PublicRoutes>
        </Suspense>
      ),
      children: [
        {
          index: true,
          element: (
            <Suspense fallback={<LazyLoader />}>
              <Home />
            </Suspense>
          ),
        },
        {
          path: "/contact_Us",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <ContactUs />
            </Suspense>
          ),
        },
      ],
    },
    {
      path: "account",
      element: (
        <Suspense fallback={<LazyLoader />}>
          <PublicRoutes accessToken={accessToken}>
          <AuthLayout />
          </PublicRoutes>
        </Suspense>
      ),
      children: [
        {
          path: "signin",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <Login />
            </Suspense>
          ),
        },
        {
          path: "signup",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <SignUp />
            </Suspense>
          ),
        },
        {
          path: "forgot-password",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <ForgetPassword />
            </Suspense>
          ),
        },
      ],
    },
    {
      element: (
        <Suspense fallback={<LazyLoader />}>
          <PrivateRoutes accessToken={accessToken} user={user}>
            <OnboardingLayout />,
          </PrivateRoutes>
        </Suspense>
      ),
      children: [
        {
          path: "patients-onboard",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <PatientOnboard />
            </Suspense>
          ),
        },

        {
          path: "verify-account",
          element: (
            <Suspense fallback={<LazyLoader />}>
              <VerifyAccount />
            </Suspense>
          ),
        },
      ],
    },
    {
      path: "dashboard",
      element: (
        <PrivateRoutes accessToken={accessToken} user={user}>
          <DashBoardLayout />,
        </PrivateRoutes>
      ),
    },
  ];
  const router = createBrowserRouter(routes);
  return <RouterProvider router={router} />;
}
