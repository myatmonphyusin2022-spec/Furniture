import { redirect, type ActionFunctionArgs } from "react-router";
import { AxiosError } from "axios";
import { authApi } from "@/api";

export const loginAction = async ({ request }: ActionFunctionArgs) => {
  const formData = await request.formData();
  const authData = {
    phone: formData.get("phone"),
    password: formData.get("password"),
  };

  try {
    const response = await authApi.post("/auth/login", authData);

    if (response.status !== 200) {
      return {
        error:
          response.data?.message || response.data?.error || "Login Failed!",
      };
    }

    const rawRedirect = new URL(request.url).searchParams.get("redirect");
    const redirectTo =
      rawRedirect && rawRedirect.startsWith("/") ? rawRedirect : "/";

    return redirect(redirectTo);
  } catch (error) {
    if (error instanceof AxiosError) {
      const data = error.response?.data;
      const errorMessage =
        typeof data === "string"
          ? data.includes("<html") || data.includes("<!DOCTYPE")
            ? "Login Failed!"
            : data
          : data?.message || data?.error;

      return {
        error: errorMessage || "Login Failed!",
      };
    }

    throw error;
  }
};

export const logoutAction = async () => {
  try {
    await authApi.post("/auth/logout");
  } catch (error) {
    if (error instanceof AxiosError && error.response?.status !== 401) {
      console.error("logout failed", error);
    }
  }

  return redirect("/login");
};
