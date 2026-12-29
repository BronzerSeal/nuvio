import { Button } from "@/shared/ui/button";
import { DialogFooter } from "@/shared/ui/dialog";
import ErrorMsg from "@/shared/ui/error-msg";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { getErrorMessage } from "@/shared/utils/get-error-msg";
import React from "react";
import { useForm } from "react-hook-form";
import { useJoinOrCreateCompany } from "../queries/queries";

interface FormInput {
  companyName: string;
}

interface Props {
  onSuccess: (companyId: string) => void;
}

const JoinCompanyForm: React.FC<Props> = ({ onSuccess }) => {
  const { mutate, isPending } = useJoinOrCreateCompany();
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm<FormInput>({ mode: "onSubmit" });

  const onSubmit = (data: FormInput) => {
    mutate(
      { companyName: data.companyName, logo: "gallery" },
      {
        onError: (error) => {
          setError("root", {
            type: "server",
            message: getErrorMessage(error),
          });
        },
        onSuccess: (company) => {
          reset();
          onSuccess(company.companyId);
        },
      },
    );
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-3">
        <Label htmlFor="join-company-name">Company name</Label>
        <Input
          id="join-company-name"
          placeholder="Pixel"
          required
          {...register("companyName", {
            required: "Company name is required",
          })}
        />

        <ErrorMsg error={errors.root?.message} />
      </div>
      <DialogFooter>
        <Button type="submit" disabled={isPending}>
          Enter
        </Button>
      </DialogFooter>
    </form>
  );
};

export default JoinCompanyForm;
