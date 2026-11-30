import { redirect } from "react-router";
import api, { authApi } from "@/api";
import useAuthStore, { Status } from "@/store/authStore";

export const homeloader = async () => {
  try {
    const response = await api.get("users/products?limit=8");
    const posts = await api.get("users/posts/infinite?limit=3");

    // const [products, posts] = await Promise.all([
    //   api.get("users/products?limit=8"),
    //   api.get("users/posts/infinite?limit=3"),
    // ]);

    return { productsData: response.data, postData: posts.data };
  } catch (error) {
    console.log("HomeLoader error:", error);
    return { productsData: null, postData: null };
  }
};

export const loginLoader = async () => {
  try {
    const res = await authApi.get("/auth/auth-check");
    if (res.status === 200) {
      return redirect("/");
    }
    return null;
  } catch {
    return null;
  }
};

export const otpLoader = async () => {
  const authStore = useAuthStore.getState();
  if (authStore.status !== Status.otp) {
    return redirect("/register");
  }
  return null;
};

export const confirmLoader = async () => {
  const authStore = useAuthStore.getState();
  if (authStore.status !== Status.confirm) {
    return redirect("/register");
  }
  return null;
};
