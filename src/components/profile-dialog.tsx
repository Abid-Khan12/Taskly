"use client";

import { useState } from "react";
import { CheckIcon } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { PROJECT_IMAGES, type ImageKey, getImageSrc } from "@/constant/data";
import { useUserStore } from "@/store/user-store";

type ProfileDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

function ProfileDialog({ open, onOpenChange }: ProfileDialogProps) {
  const { user, updateUser } = useUserStore();

  const isImageKey = (val: string): val is ImageKey =>
    PROJECT_IMAGES.some((img) => img.key === val);

  const currentSrc = isImageKey(user.avatar)
    ? getImageSrc(user.avatar)
    : user.avatar;

  const [name, setName] = useState(user.name);
  const [selectedKey, setSelectedKey] = useState<ImageKey | null>(
    isImageKey(user.avatar) ? user.avatar : null,
  );
  const [popoverOpen, setPopoverOpen] = useState(false);

  const previewSrc = selectedKey ? getImageSrc(selectedKey) : currentSrc;

  const handleSave = () => {
    updateUser({
      name,
      avatar: selectedKey ?? user.avatar,
    });
    onOpenChange(false);
  };

  const handleCancel = () => {
    setName(user.name);
    setSelectedKey(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
          <DialogDescription>
            Update your name and profile picture.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-6 py-2">
          <div className="flex flex-col items-center gap-3">
            <Avatar className="size-20">
              <AvatarImage src={previewSrc} alt={name} />
              <AvatarFallback className="text-2xl">
                {name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
              <PopoverTrigger
                render={<Button type="button" variant="outline" size="sm" />}
              >
                Change Picture
              </PopoverTrigger>
              <PopoverContent className="w-64 p-3" align="center">
                <p className="text-xs text-muted-foreground mb-3 font-medium">
                  Select a profile picture
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {PROJECT_IMAGES.map((img) => (
                    <button
                      key={img.key}
                      type="button"
                      onClick={() => {
                        setSelectedKey(img.key);
                        setPopoverOpen(false);
                      }}
                      className={cn(
                        "relative rounded-lg overflow-hidden ring-2 ring-transparent transition-all hover:ring-primary/50 focus:outline-none focus:ring-primary",
                        selectedKey === img.key && "ring-primary",
                      )}
                    >
                      <Avatar className="size-full rounded-none aspect-square">
                        <AvatarImage
                          src={img.src}
                          alt={img.label}
                          className="object-cover"
                        />
                        <AvatarFallback>{img.label.charAt(0)}</AvatarFallback>
                      </Avatar>
                      {selectedKey === img.key && (
                        <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                          <CheckIcon className="size-4 text-primary" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          </div>

          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="profile-name">Display Name</FieldLabel>
              <Input
                id="profile-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
              />
            </Field>
          </FieldGroup>
        </div>

        <DialogFooter className="flex gap-2">
          <Button type="button" variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button type="button" onClick={handleSave} disabled={!name.trim()}>
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default ProfileDialog;
