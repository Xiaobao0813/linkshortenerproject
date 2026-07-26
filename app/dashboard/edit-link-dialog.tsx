"use client";

import { useState, useTransition, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateLinkAction } from "./actions";
import { useRouter } from "next/navigation";

interface EditLinkDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  link: { id: number; url: string; shortCode: string };
}

export function EditLinkDialog({
  open,
  onOpenChange,
  link,
}: EditLinkDialogProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [url, setUrl] = useState(link.url);
  const [shortCode, setShortCode] = useState(link.shortCode);

  useEffect(() => {
    if (open) {
      setUrl(link.url);
      setShortCode(link.shortCode);
      setError(null);
    }
  }, [open, link.url, link.shortCode]);

  function handleClose(isOpen: boolean) {
    if (!isPending) {
      setError(null);
      onOpenChange(isOpen);
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    startTransition(async () => {
      const result = await updateLinkAction({ id: link.id, url, shortCode });
      if (result.error) {
        setError(result.error);
      } else {
        onOpenChange(false);
        router.refresh();
      }
    });
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>編輯連結</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="edit-shortCode">短網址代碼</Label>
            <Input
              id="edit-shortCode"
              value={shortCode}
              onChange={(e) => setShortCode(e.target.value)}
              placeholder="shortCode"
              required
              disabled={isPending}
            />
            <p className="text-xs text-muted-foreground">
              只允許英文、數字、連字號（-）與底線（_）
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-url">原始網址</Label>
            <Input
              id="edit-url"
              name="url"
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              required
              disabled={isPending}
            />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleClose(false)}
              disabled={isPending}
            >
              取消
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "儲存中…" : "儲存"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
