"use client";
import { useCompanyMemberships, useCompanyMembersHook } from "@/entity/company";
import { Button } from "@/shared/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/shared/ui/drawer/drawer";
import { SidebarMenuButton, SidebarMenuItem } from "@/shared/ui/sidebar";
import { User } from "lucide-react";
import { useParams } from "next/navigation";
import { UserCard } from "./user-card";
import React from "react";
import AddUserFrom from "./add-user-form";
import SearchResults from "./search-results";

export function MemberDrawer() {
  const { companyId } = useParams() as { companyId: string | undefined };
  // const { data: memberships } = useCompanyMemberships(companyId!, !!companyId);
  const { members: memberships, cursor } = useCompanyMembersHook(
    companyId!,
    !!companyId,
  );
  const [showForm, setShowForm] = React.useState(false);
  const [query, setQuery] = React.useState("");

  return (
    <SidebarMenuItem>
      <Drawer direction="right">
        <DrawerTrigger asChild>
          <SidebarMenuButton asChild className="py-4 cursor-pointer">
            <div className="flex w-full items-center ">
              <User />
              <span>Members</span>
            </div>
          </SidebarMenuButton>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <div className="flex items-center justify-between">
              <div>
                <DrawerTitle>Members</DrawerTitle>
                <DrawerDescription>All company members</DrawerDescription>
              </div>

              <Button onClick={() => setShowForm(true)}>Add member</Button>
            </div>
          </DrawerHeader>

          <div className="min-h-0 flex-1 overflow-y-auto">
            {showForm && (
              <AddUserFrom
                onClose={() => {
                  setShowForm(false);
                  setQuery("");
                }}
                onSearch={(value) => setQuery(value)}
              />
            )}

            {query ? (
              <SearchResults query={query} />
            ) : (
              memberships?.map((member) => (
                <UserCard key={member.id} user={member.user} />
              ))
            )}
          </div>

          {cursor}

          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="outline" className="w-full">
                Cancel
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </SidebarMenuItem>
  );
}
