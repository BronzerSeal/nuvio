import {
  Tabs,
  TabsContent,
  TabsContents,
  TabsList,
  TabsTrigger,
} from "@/shared/ui/animate-tabs";
import { Modal } from "@/shared/ui/dialog";
import { SITE_ENDPOINTS } from "@/shared/config/site-endpoints";
import { useRouter } from "next/navigation";
import React from "react";
import CreateCompanyForm from "./create-company-form";
import JoinCompanyForm from "./join-company-form";

interface Props {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const CreateCompanyModal: React.FC<Props> = ({ isOpen, setIsOpen }) => {
  const router = useRouter();
  const [activeTab, setActiveTab] = React.useState("create");

  const handleClose = () => {
    setActiveTab("create");
    setIsOpen(false);
  };

  const handleSuccess = (companyId: string) => {
    handleClose();
    router.push(SITE_ENDPOINTS.companyBoards(companyId));
  };

  return (
    <Modal
      open={isOpen}
      onClose={handleClose}
      title="Company"
      description="Create a new company or join an existing one"
    >
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsContents className="pt-3">
          <TabsContent value="create" className="flex flex-col gap-6">
            <CreateCompanyForm onSuccess={handleSuccess} />
          </TabsContent>
          <TabsContent value="join" className="flex flex-col gap-6">
            <JoinCompanyForm onSuccess={handleSuccess} />
          </TabsContent>
        </TabsContents>
        <TabsList className="w-full">
          <TabsTrigger value="create">Create</TabsTrigger>
          <TabsTrigger value="join">Join</TabsTrigger>
        </TabsList>
      </Tabs>
    </Modal>
  );
};
