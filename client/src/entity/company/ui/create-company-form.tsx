import { Button } from "@/shared/ui/button";
import { DialogFooter } from "@/shared/ui/dialog";
import ErrorMsg from "@/shared/ui/error-msg";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { cn } from "@/shared/lib/utils";
import { getErrorMessage } from "@/shared/utils/get-error-msg";
import React from "react";
import { useForm } from "react-hook-form";
import { COMPANY_ICONS, CompanyIcon } from "../consts/company-icons";
import { useJoinOrCreateCompany } from "../queries/queries";

interface FormInput {
  companyName: string;
  companyDescription?: string;
  companyLogo: CompanyIcon;
}

interface Props {
  onSuccess: (companyId: string) => void;
}

const CreateCompanyForm: React.FC<Props> = ({ onSuccess }) => {
  const { mutate, isPending } = useJoinOrCreateCompany();
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormInput>({
    mode: "onSubmit",
    defaultValues: { companyLogo: "gallery" },
  });

  const onSubmit = (data: FormInput) => {
    mutate(
      {
        companyName: data.companyName,
        description: data.companyDescription,
        logo: data.companyLogo,
      },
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

  const selectedLogo = watch("companyLogo");

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-3">
        <Label htmlFor="company-name">Company name</Label>
        <Input
          id="company-name"
          placeholder="Pixel"
          required
          {...register("companyName", {
            required: "Company name is required",
          })}
        />
        <Label htmlFor="company-description">Company description</Label>
        <Input
          id="company-description"
          placeholder="A short description"
          {...register("companyDescription")}
        />
        <Label>Choose company logo</Label>
        <div className="flex flex-wrap gap-3">
          {Object.entries(COMPANY_ICONS).map(([key, Icon]) => (
            <button
              key={key}
              type="button"
              onClick={() =>
                setValue("companyLogo", key as CompanyIcon, {
                  shouldValidate: true,
                  shouldDirty: true,
                })
              }
              className={cn(
                "cursor-pointer rounded-sm border p-3 transition-all hover:bg-muted",
                selectedLogo === key
                  ? "border-primary bg-muted ring-2 ring-primary/20"
                  : "border-border",
              )}
            >
              <Icon className="size-5" />
            </button>
          ))}
        </div>
        <ErrorMsg error={errors.root?.message} />
      </div>
      <DialogFooter>
        <Button type="submit" disabled={isPending}>
          Create
        </Button>
      </DialogFooter>
    </form>
  );
};

export default CreateCompanyForm;
