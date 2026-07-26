"use client";

import { useState, useTransition } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { EditLinkDialog } from "./edit-link-dialog";
import { deleteLinkAction } from "./actions";
import { useRouter } from "next/navigation";

interface LinkCardProps {
  link: {
    id: number;
    url: string;
    shortCode: string;
    updatedAt: Date;
  };
}

export function LinkCard({ link }: LinkCardProps) {
  const router = useRouter();
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      await deleteLinkAction({ id: link.id });
      router.refresh();
    });
  }

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-base font-medium">
            /{link.shortCode}
          </CardTitle>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setEditOpen(true)}
              aria-label="編輯"
            >
              <Pencil />
            </Button>
            <Button
              variant="destructive"
              size="icon"
              className="h-8 w-8"
              onClick={() => setDeleteOpen(true)}
              disabled={isPending}
              aria-label="刪除"
            >
              <Trash2 />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-600 hover:underline break-all"
          >
            {link.url}
          </a>
          <p className="text-xs text-muted-foreground mt-2">
            更新於 {new Date(link.updatedAt).toLocaleString("zh-TW")}
          </p>
        </CardContent>
      </Card>

      <EditLinkDialog open={editOpen} onOpenChange={setEditOpen} link={link} />

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>確定要刪除此連結？</AlertDialogTitle>
            <AlertDialogDescription>
              短網址{" "}
              <span className="font-medium text-foreground">
                /{link.shortCode}
              </span>{" "}
              將被永久刪除，此動作無法復原。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isPending}>取消</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isPending}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isPending ? "刪除中…" : "確認刪除"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
