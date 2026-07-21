'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CreateLinkDialog } from './create-link-dialog';

export function CreateLinkButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>建立新連結</Button>
      <CreateLinkDialog open={open} onOpenChange={setOpen} />
    </>
  );
}
