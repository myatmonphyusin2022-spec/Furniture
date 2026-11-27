import { redirect } from "react-router";
import { authApi } from "@/api";

export const homeloader = async () => {
  try {
    return null;
  } catch (error) {
    console.log("HomeLoader error:", error);
    return null;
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
