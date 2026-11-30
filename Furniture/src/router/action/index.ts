import { redirect, type ActionFunctionArgs } from "react-router";
import { AxiosError } from "axios";
import { authApi } from "@/api";
import useAuthStore, { Status } from "@/store/authStore";

function extractAxiosErrorMessage(error: AxiosError, fallback: string): string {
  const data = error.response?.data;
  if (typeof data === "string") {
    return data.includes("<html") || data.includes("<!DOCTYPE")
      ? fallback
      : data || fallback;
  }
  if (data && typeof data === "object") {
    const record = data as { message?: string; error?: string };
    return record.message || record.error || fallback;
  }
  return fallback;
}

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
      return {
        error: extractAxiosErrorMessage(error, "Login Failed!"),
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

export const registerAction = async ({ request }: ActionFunctionArgs) => {
  const formData = await request.formData();
  const credentials = Object.fromEntries(formData);
  const authStore = useAuthStore.getState();

  try {
    const response = await authApi.post("/auth/register", credentials);

    if (response.status !== 200) {
      return {
        error:
          response.data?.message ||
          response.data?.error ||
          "Sending OTP failed!.",
      };
    }

    authStore.setAuth(response.data.phone, response.data.token, Status.otp);

    return redirect("/register/otp");
  } catch (error) {
    if (error instanceof AxiosError) {
      return {
        error: extractAxiosErrorMessage(error, "Registration Failed!"),
      };
    }

    throw error;
  }
};

export const otpAction = async ({ request }: ActionFunctionArgs) => {
  const formData = await request.formData();
  const authStore = useAuthStore.getState();

  const credentials = {
    phone: authStore.phone,
    otp: formData.get("otp"),
    token: authStore.token,
  };

  try {
    const response = await authApi.post("/auth/verify-otp", credentials);

    if (response.status !== 200) {
      return {
        error:
          response.data?.message ||
          response.data?.error ||
          "Verifying OTP failed!.",
      };
    }

    authStore.setAuth(response.data.phone, response.data.token, Status.confirm);

    return redirect("/register/confirm-password");
  } catch (error) {
    if (error instanceof AxiosError) {
      return {
        error: extractAxiosErrorMessage(error, "Verifying OTP failed!"),
      };
    }

    throw error;
  }
};

export const confirmAction = async ({ request }: ActionFunctionArgs) => {
  const formData = await request.formData();
  const authStore = useAuthStore.getState();

  const credentials = {
    phone: authStore.phone,
    password: formData.get("password"),
    token: authStore.token,
  };

  try {
    const response = await authApi.post("/auth/confirm-password", credentials);

    if (response.status !== 200) {
      return {
        error:
          response.data?.message ||
          response.data?.error ||
          "Registration failed!.",
      };
    }

    authStore.clearAuth();

    return redirect("/");
  } catch (error) {
    if (error instanceof AxiosError) {
      return {
        error: extractAxiosErrorMessage(error, "Registration failed!"),
      };
    }

    throw error;
  }
};
