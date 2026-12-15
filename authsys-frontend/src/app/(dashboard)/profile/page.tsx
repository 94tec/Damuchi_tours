"use client";

import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Save, KeyRound, Shield, Mail, Phone, CircleCheck, UserPlus, Pencil, Loader2, AlertTriangle, Copy, IdCard } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger, DialogDescription,
} from "@/components/ui/dialog";
import { authApi } from "@/lib/auth-api";
import { useAuthStore } from "@/store/auth-store";
import type { ApiError, UserProfile } from "@/types/auth";
import { passwordSchema } from "@/lib/validations/auth";

const profileSchema = z.object({
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  phoneNumber: z.string().min(7, "Enter a valid phone number"),
  bio: z.string().max(500, "Bio must be under 500 characters").optional(),
});

const pwSchema = z.object({
  currentPassword: z.string().min(1, "Required"),
  newPassword: passwordSchema,
  confirm: z.string().min(1, "Required"),
}).refine((d) => d.newPassword === d.confirm, {
  message: "Passwords don't match",
  path: ["confirm"],
});

type ProfileForm = z.infer<typeof profileSchema>;
type PwForm = z.infer<typeof pwSchema>;

function formatDate(value?: string, withTime = false) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    ...(withTime ? { timeStyle: "short" } : {}),
  }).format(date);
}

function label(value: string) {
  return value.replace(/^ROLE_/, "").replace(/_/g, " ").toLowerCase().replace(/^\w/, (c) => c.toUpperCase());
}

function Detail({ term, children, wide = false }: { term: string; children: React.ReactNode; wide?: boolean }) {
  return (
      <div className={wide ? "min-w-0 sm:col-span-2" : "min-w-0"}>
        <dt className="text-xs text-muted-foreground">{term}</dt>
        <dd className="mt-0.5 break-words text-sm font-medium">{children || "—"}</dd>
      </div>
  );
}

function FieldError({ message }: { message?: string }) {
  return message ? <p role="alert" className="mt-1 text-xs text-destructive">{message}</p> : null;
}

/* =========================
   Small reusable pieces — mirrors the icon-chip + tone
   pattern used on the bootstrap diagnostics page, so
   status/verification state reads consistently app-wide.
   ========================= */

function CardIcon({ icon: Icon }: { icon: React.ComponentType<{ className?: string }> }) {
  return (
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/10">
      <Icon className="h-3.5 w-3.5 text-accent" />
    </span>
  );
}

function VerificationRow({
                           icon: Icon, label, verified,
                         }: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  verified: boolean;
}) {
  return (
      <div className="flex items-center justify-between py-1.5">
      <span className="flex items-center gap-2 text-muted-foreground">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </span>
        <Badge
            variant={verified ? "success" : "warning"}
            className="gap-1 rounded-full px-2 text-[10px] font-medium"
        >
          {verified && <CircleCheck className="h-2.5 w-2.5" />}
          {verified ? "Verified" : "Pending"}
        </Badge>
      </div>
  );
}

/* =========================
   Profile setup / edit dialog — same form serves both
   "complete your profile" (first time) and "edit profile"
   (returning user) flows, keyed off `mode`.
   ========================= */

function ProfileFormDialog({
                             mode,
                             open,
                             onOpenChange,
                             defaultValues,
                             onSaved,
                             trigger,
                           }: {
  mode: "create" | "edit";
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultValues: Partial<ProfileForm>;
  onSaved: (profile: UserProfile) => void;
  trigger?: React.ReactNode;
}) {
  const [isSaving, setIsSaving] = useState(false);

  const form = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: defaultValues.firstName ?? "",
      lastName: defaultValues.lastName ?? "",
      phoneNumber: defaultValues.phoneNumber ?? "",
      bio: defaultValues.bio ?? "",
    },
  });

  // Re-sync form values whenever the dialog opens with fresh defaults
  // (e.g. opening "edit" after "create" already ran once this session).
  useEffect(() => {
    if (open) {
      form.reset({
        firstName: defaultValues.firstName ?? "",
        lastName: defaultValues.lastName ?? "",
        phoneNumber: defaultValues.phoneNumber ?? "",
        bio: defaultValues.bio ?? "",
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  async function onSubmit(values: ProfileForm) {
    setIsSaving(true);
    try {
      const saved = await authApi.updateProfile(values);
      onSaved(saved);
      if ((values.bio ?? "") !== (saved.bio ?? "")) {
        toast.warning("Your details were saved, but the bio wasn't.");
      } else {
        toast.success(mode === "create" ? "Profile set up" : "Profile updated");
      }
      onOpenChange(false);
    } catch (err) {
      toast.error((err as ApiError).message || "Couldn't save profile.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
        <DialogContent className="w-[calc(100%-2rem)] sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2.5">
              <CardIcon icon={mode === "create" ? UserPlus : Pencil} />
              {mode === "create" ? "Complete your profile" : "Edit profile"}
            </DialogTitle>
            <DialogDescription>
              {mode === "create"
                  ? "A few details so your account is ready to go."
                  : "Update your personal details below."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <Label htmlFor="firstName">First name</Label>
                <Input id="firstName" {...form.register("firstName")} className="mt-1.5" />
                {form.formState.errors.firstName && (
                    <p className="mt-1 text-xs text-destructive">{form.formState.errors.firstName.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="lastName">Last name</Label>
                <Input id="lastName" {...form.register("lastName")} className="mt-1.5" />
                {form.formState.errors.lastName && (
                    <p className="mt-1 text-xs text-destructive">{form.formState.errors.lastName.message}</p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="phoneNumber">Phone number</Label>
              <Input id="phoneNumber" {...form.register("phoneNumber")} className="mt-1.5" placeholder="+254…" />
              {form.formState.errors.phoneNumber && (
                  <p className="mt-1 text-xs text-destructive">{form.formState.errors.phoneNumber.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="bio">Bio <span className="text-muted-foreground font-normal">(optional)</span></Label>
              <Textarea
                  id="bio"
                  {...form.register("bio")}
                  className="mt-1.5 resize-none"
                  rows={3}
                  placeholder="A short description about you"
              />
              {form.formState.errors.bio && (
                  <p className="mt-1 text-xs text-destructive">{form.formState.errors.bio.message}</p>
              )}
            </div>

            <DialogFooter className="flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-2">
              <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="w-full sm:w-auto"
                  onClick={() => onOpenChange(false)}
                  disabled={isSaving}
              >
                Cancel
              </Button>
              <Button type="submit" variant="accent" size="sm" className="w-full sm:w-auto" disabled={isSaving}>
                {isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                {mode === "create" ? "Save & continue" : "Save changes"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
  );
}

export default function ProfilePage() {
  const { user, setUser } = useAuthStore();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [profileMissing, setProfileMissing] = useState(false);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isChangingPw, setIsChangingPw] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"create" | "edit">("edit");

  const pwForm = useForm<PwForm>({
    resolver: zodResolver(pwSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirm: "" },
  });

  const loadProfile = useCallback(() => {
    setIsLoadingProfile(true);
    setLoadError(null);

    authApi.getCurrentUser()
        .then((u) => setUser(u))
        .catch((err: ApiError) => {
          console.error("Failed to refresh current user:", err);
        });

    authApi.getProfile()
        .then((p) => {
          setProfile(p);
          setProfileMissing(false);
        })
        .catch((err: ApiError) => {
          if (err.status === 404) setProfileMissing(true);
          else setLoadError(err.message || "Couldn't load your profile.");
        })
        .finally(() => setIsLoadingProfile(false));
  }, [setUser]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  function handleSaved(saved: UserProfile) {
    setProfile(saved);
    setProfileMissing(false);
    // Keep the name in the top bar current.
    const current = useAuthStore.getState().user;
    if (current) {
      setUser({
        ...current,
        firstName: saved.firstName ?? current.firstName,
        lastName: saved.lastName ?? current.lastName,
        phoneNumber: saved.phoneNumber ?? current.phoneNumber,
      });
    }
  }

  async function copyId(id: string) {
    try {
      await navigator.clipboard.writeText(id);
      toast.success("Account ID copied");
    } catch {
      toast.error("Couldn't copy the ID.");
    }
  }

  function openCreateDialog() {
    setDialogMode("create");
    setDialogOpen(true);
  }

  function openEditDialog() {
    setDialogMode("edit");
    setDialogOpen(true);
  }

  async function changePassword(values: PwForm) {
    setIsChangingPw(true);
    try {
      await authApi.changePassword({
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
        confirmPassword: values.confirm,
      });
      pwForm.reset();
      toast.success("Password changed successfully");
    } catch (err) {
      toast.error((err as ApiError).message || "Couldn't change password.");
    } finally {
      setIsChangingPw(false);
    }
  }

  const displayUser = {
    firstName: profile?.firstName ?? user?.firstName,
    lastName: profile?.lastName ?? user?.lastName,
    email: profile?.email ?? user?.email,
    phoneNumber: profile?.phoneNumber ?? user?.phoneNumber,
    roles: profile?.roles?.length ? profile.roles : user?.roles,
  };
  const accountId = user?.id ?? profile?.userId;
  const statusVariant =
      user?.status === "ACTIVE" ? "success" : user?.status === "PENDING_APPROVAL" ? "warning" : "secondary";
  const initials = `${displayUser?.firstName?.[0] ?? ""}${displayUser?.lastName?.[0] ?? ""}`.toUpperCase();

  return (
      <div className="space-y-7">
        <PageHeader
            eyebrow="Account"
            title="My profile"
            subtitle="Manage your personal details and security settings."
            action={
              !isLoadingProfile && !profileMissing && !loadError ? (
                  <Button variant="outline" size="sm" onClick={openEditDialog}>
                    <Pencil className="h-3.5 w-3.5" />
                    Edit profile
                  </Button>
              ) : undefined
            }
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left: identity + status */}
          <Card className="relative h-fit overflow-hidden shadow-sm">
            <span className="absolute inset-x-0 top-0 h-0.5 bg-accent/60" />
            <CardContent className="flex flex-col items-center p-6 text-center">
              <Avatar className="h-20 w-20 ring-4 ring-accent/10">
                <AvatarFallback className="bg-accent/10 text-2xl font-semibold text-accent">
                  {initials || "?"}
                </AvatarFallback>
              </Avatar>
              <p className="mt-3.5 font-display text-lg font-semibold tracking-tight">
                {displayUser?.firstName ? `${displayUser.firstName} ${displayUser.lastName ?? ""}` : "New account"}
              </p>
              <p className="text-sm text-muted-foreground">{displayUser?.email}</p>

              <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                {displayUser?.roles?.map((r) => (
                    <Badge key={r} variant="secondary" className="rounded-full text-[10px] font-medium">
                      {label(r)}
                    </Badge>
                ))}
              </div>

              <Separator className="my-4" />

              <div className="w-full space-y-0.5 text-left text-xs">
                <VerificationRow icon={Mail} label="Email" verified={!!user?.emailVerified} />
                <VerificationRow icon={Phone} label="Phone" verified={!!user?.phoneVerified} />
                <div className="flex items-center justify-between py-1.5">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Shield className="h-3.5 w-3.5" />
                  Account status
                </span>
                  <Badge variant={statusVariant} className="rounded-full px-2 text-[10px] font-medium">
                    {user?.status ? label(user.status) : "—"}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Right: profile setup CTA (first time) or forms */}
          <div className="space-y-5 lg:col-span-2">
            {isLoadingProfile ? (
                <Card className="shadow-sm">
                  <CardContent className="flex items-center justify-center gap-2 p-10 text-sm text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Loading your profile…
                  </CardContent>
                </Card>
            ) : loadError ? (
                <Card className="border-destructive/30 shadow-sm">
                  <CardContent className="flex flex-col items-center gap-3 p-8 text-center">
                    <AlertTriangle className="h-6 w-6 text-destructive" />
                    <p className="text-sm">{loadError}</p>
                    <Button variant="outline" size="sm" onClick={loadProfile}>Try again</Button>
                  </CardContent>
                </Card>
            ) : profileMissing ? (
                <Card className="shadow-sm">
                  <CardContent className="flex flex-col items-center gap-3 p-8 text-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                      <UserPlus className="h-6 w-6 text-accent" />
                    </span>
                    <div>
                      <p className="font-display text-base font-semibold tracking-tight">
                        Set up your profile
                      </p>
                      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                        Add your name and contact details so we can personalize your account.
                      </p>
                    </div>
                    <Button variant="accent" size="sm" className="mt-2" onClick={openCreateDialog}>
                      <UserPlus className="h-3.5 w-3.5" />
                      Complete profile
                    </Button>
                  </CardContent>
                </Card>
            ) : (
                <Card className="shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2.5 text-base font-semibold tracking-tight">
                      <CardIcon icon={Shield} />
                      Personal details
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                      <Detail term="First name">{displayUser.firstName}</Detail>
                      <Detail term="Last name">{displayUser.lastName}</Detail>
                      <Detail term="Email">{displayUser.email}</Detail>
                      <Detail term="Phone number">{displayUser.phoneNumber}</Detail>
                      {profile?.username && <Detail term="Username">{profile.username}</Detail>}
                      {profile?.department && <Detail term="Department">{profile.department}</Detail>}
                      {profile?.bio && <Detail term="Bio" wide>{profile.bio}</Detail>}
                    </dl>
                  </CardContent>
                </Card>
            )}

            {/* Account information */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2.5 text-base font-semibold tracking-tight">
                  <CardIcon icon={IdCard} />
                  Account information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                  <Detail term="Member since">{formatDate(user?.createdAt ?? profile?.createdAt)}</Detail>
                  <Detail term="Last sign-in">{formatDate(user?.lastLoginAt, true)}</Detail>
                  <Detail term="Password last changed">{formatDate(user?.passwordLastChanged)}</Detail>
                  <Detail term="Profile last updated">{formatDate(profile?.updatedAt)}</Detail>
                  <Detail term="Account ID" wide>
                    {accountId && (
                        <span className="inline-flex max-w-full items-center gap-1">
                          <span className="break-all font-mono text-xs">{accountId}</span>
                          <Button type="button" variant="ghost" size="sm" onClick={() => copyId(accountId)} aria-label="Copy account ID">
                            <Copy className="h-3.5 w-3.5" />
                          </Button>
                        </span>
                    )}
                  </Detail>
                </dl>

                {!!user?.permissions?.length && (
                    <>
                      <Separator className="my-4" />
                      <p className="mb-2 text-xs text-muted-foreground">Permissions</p>
                      <div className="flex flex-wrap gap-1.5">
                        {user.permissions.map((p) => (
                            <Badge key={p} variant="secondary" className="rounded-full text-[10px] font-medium">
                              {label(p)}
                            </Badge>
                        ))}
                      </div>
                    </>
                )}
              </CardContent>
            </Card>

            {/* Change password */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2.5 text-base font-semibold tracking-tight">
                  <CardIcon icon={KeyRound} />
                  Change password
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={pwForm.handleSubmit(changePassword)} className="space-y-4">
                  <div>
                    <Label htmlFor="currentPassword">Current password</Label>
                    <Input id="currentPassword" type="password" autoComplete="current-password" {...pwForm.register("currentPassword")} className="mt-1.5" />
                    <FieldError message={pwForm.formState.errors.currentPassword?.message} />
                  </div>
                  <div>
                    <Label htmlFor="newPassword">New password</Label>
                    <Input id="newPassword" type="password" autoComplete="new-password" {...pwForm.register("newPassword")} className="mt-1.5" />
                    <p className="mt-1 text-xs text-muted-foreground">
                      At least 10 characters, with upper and lower case letters, a number and a symbol.
                    </p>
                    {pwForm.formState.errors.newPassword && (
                        <p className="mt-1 text-xs text-destructive">{pwForm.formState.errors.newPassword.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="confirm">Confirm new password</Label>
                    <Input id="confirm" type="password" autoComplete="new-password" {...pwForm.register("confirm")} className="mt-1.5" />
                    {pwForm.formState.errors.confirm && (
                        <p className="mt-1 text-xs text-destructive">{pwForm.formState.errors.confirm.message}</p>
                    )}
                  </div>
                  <Separator />
                  <div className="flex justify-end">
                    <Button type="submit" variant="accent" size="sm" loading={isChangingPw}>
                      {!isChangingPw && <KeyRound className="h-3.5 w-3.5" />}
                      Update password
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        <ProfileFormDialog
            mode={dialogMode}
            open={dialogOpen}
            onOpenChange={setDialogOpen}
            defaultValues={{
              firstName: displayUser?.firstName ?? "",
              lastName: displayUser?.lastName ?? "",
              phoneNumber: displayUser?.phoneNumber ?? "",
              bio: profile?.bio ?? "",
            }}
            onSaved={handleSaved}
        />
      </div>
  );
}