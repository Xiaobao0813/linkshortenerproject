"use server";

import { auth } from "@clerk/nextjs/server";
import { z } from "zod";
import { nanoid } from "nanoid";
import { createLink, updateLink, deleteLink } from "@/data/links";

const safeUrlSchema = z
  .string()
  .url({ message: "請輸入有效的網址" })
  .refine(
    (url) => {
      try {
        const { protocol } = new URL(url);
        return protocol === "http:" || protocol === "https:";
      } catch {
        return false;
      }
    },
    { message: "只允許 http 或 https 開頭的網址" },
  );

const schema = z.object({
  url: safeUrlSchema,
  shortCode: z
    .string()
    .regex(/^[a-zA-Z0-9_-]+$/, { message: "只允許英文、數字、連字號與底線" })
    .optional()
    .transform((val) => (val && val.trim() !== "" ? val : nanoid(8))),
});

export async function createLinkAction(input: {
  url: string;
  shortCode?: string;
}) {
  const { userId } = await auth();
  if (!userId) return { error: "未登入" };

  const result = schema.safeParse(input);
  if (!result.success) return { error: result.error.issues[0].message };

  try {
    await createLink({ ...result.data, userId });
    return { success: true };
  } catch {
    return { error: "建立失敗，短網址代碼可能已被使用，請換一個再試" };
  }
}

const updateSchema = z.object({
  url: safeUrlSchema,
  shortCode: z
    .string()
    .min(1, { message: "短網址代碼不得為空" })
    .regex(/^[a-zA-Z0-9_-]+$/, { message: "只允許英文、數字、連字號與底線" }),
});

export async function updateLinkAction(input: {
  id: number;
  url: string;
  shortCode: string;
}) {
  const { userId } = await auth();
  if (!userId) return { error: "未登入" };

  const result = updateSchema.safeParse(input);
  if (!result.success) return { error: result.error.issues[0].message };

  try {
    await updateLink(input.id, userId, {
      url: result.data.url,
      shortCode: result.data.shortCode,
    });
    return { success: true };
  } catch {
    return { error: "更新失敗，短網址代碼可能已被使用，請換一個再試" };
  }
}

export async function deleteLinkAction(input: { id: number }) {
  const { userId } = await auth();
  if (!userId) return { error: "未登入" };

  try {
    await deleteLink(input.id, userId);
    return { success: true };
  } catch {
    return { error: "刪除失敗，請稍後再試" };
  }
}
