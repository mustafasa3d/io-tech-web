"use server";

import { cookies } from "next/headers";
import apiServiceCall from "./apiServiceCall";
import { errorsHandling } from "./helper";

// here we can add server actions and functions to call apis

// example for that

export const getHomeData = async (lang: string) => {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  try {
    const data = await apiServiceCall({
      url: `home`,
      headers: token
        ? { "Accept-Language": lang, Authorization: `Bearer ${token}` }
        : { "Accept-Language": lang },
    });
    return data;
  } catch (error) {
    errorsHandling(error, lang);
  }
};
