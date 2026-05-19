"use client";

import { useState } from "react";
import {
  ChevronsUpDownIcon,
  UserIcon,
  BellIcon,
  SettingsIcon,
  LifeBuoyIcon,
  LogOutIcon,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { PROJECT_IMAGES, type ImageKey, getImageSrc } from "@/constant/data";
import { useUserStore } from "@/store/user-store";
import ProfileDialog from "@/components/profile-dialog";

export function NavUser() {
  const { isMobile } = useSidebar();
  const { user, clearUser } = useUserStore();
  const [profileOpen, setProfileOpen] = useState(false);

  const isImageKey = (val: string): val is ImageKey =>
    PROJECT_IMAGES.some((img) => img.key === val);

  const avatarSrc = isImageKey(user.avatar)
    ? getImageSrc(user.avatar)
    : user.avatar;

  return (
    <>
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<SidebarMenuButton className="text-muted-foreground" />}
            >
              <Avatar className="size-5">
                <AvatarImage alt={user.name} src={avatarSrc} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="font-medium text-sm">
                {user.name.split(" ")[0]}
              </span>
              <ChevronsUpDownIcon className="ml-auto size-3!" />
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              className="min-w-48"
              side={isMobile ? "bottom" : "right"}
              sideOffset={4}
            >
              <DropdownMenuGroup className="flex flex-col gap-1">
                <DropdownMenuItem onClick={() => setProfileOpen(true)}>
                  <UserIcon />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <BellIcon />
                  Notifications
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <SettingsIcon />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <LifeBuoyIcon />
                  Help Center
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuItem
                variant="destructive"
                onClick={() => clearUser()}
              >
                <LogOutIcon />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>

      <ProfileDialog open={profileOpen} onOpenChange={setProfileOpen} />
    </>
  );
}
