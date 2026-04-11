import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createProjectSchema,
  type CreateProjectFormData,
} from "@/lib/schemas/createProject.schema";
import AuthInput from "@/components/common/Auth/AuthInput";
import { createProject } from "@/lib/services/projects";

type Props = {
  onSuccess: () => void;
  onCancel: () => void;
  defaultValues?: { name?: string; description?: string };
  onSubmitOverride?: (data: CreateProjectFormData) => Promise<unknown>;
  isEditing?: boolean;
};

export default function CreateProjectForm({
  onSuccess,
  onCancel,
  defaultValues,
  onSubmitOverride,
  isEditing = false,
}: Props) {
  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CreateProjectFormData>({
    resolver: zodResolver(createProjectSchema),
    mode: "onTouched",
    defaultValues: defaultValues ?? {},
  });

  const description = useWatch({ control, name: "description" }) ?? "";

  const onSubmit = async (data: CreateProjectFormData) => {
    try {
      if (onSubmitOverride) {
        await onSubmitOverride(data);
      } else {
        await createProject({
          ...data,
          description: data.description ?? undefined,
        });
      }
      onSuccess();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to save project. Please try again.";
      setError("root", { message });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-6">
      <AuthInput
        label="Project title"
        type="text"
        placeholder="e.g. Skyline Residence Phase II"
        required
        error={errors.name}
        {...register("name")}
      />

      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <label className="text-label-sm text-slate-600">Description</label>
          <span className="text-xs text-slate-600/60">Optional</span>
        </div>

        <textarea
          rows={5}
          maxLength={500}
          className="input-base resize-none rounded-sm border-0"
          placeholder="Provide a high-level overview of the project's architectural objectives and key milestones..."
          {...register("description")}
        />

        <span className="text-xs text-slate-600 text-right">
          {description.length} / 500 characters
        </span>

        {errors.description && (
          <p className="text-sm text-error">{errors.description.message}</p>
        )}
      </div>

      {errors.root && (
        <p role="alert" className="text-sm text-error text-center">
          {errors.root.message}
        </p>
      )}

      <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-3 pt-10 pb-10">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-bold text-slate-600 hover:text-slate-800 transition-colors">
          Cancel
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            boxShadow:
              "0px 4px 6px -4px rgba(0, 61, 155, 0.20), 0px 10px 15px -3px rgba(0, 61, 155, 0.20)",
          }}
          className="w-full md:w-auto h-11 flex items-center justify-center shrink-0 rounded-xs bg-[#0047D1] px-6 gap-1.5 text-base font-medium text-white transition-colors duration-200 hover:bg-[#003d9b] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              {isEditing ? "Saving..." : "Creating..."}
            </span>
          ) : isEditing ? (
            "Save Changes"
          ) : (
            "Create Project"
          )}
        </button>
      </div>
    </form>
  );
}
