import clsx from "clsx";
import { useAtom } from "jotai";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { tokenAtom } from "@/atoms";
import { useGuestLogin } from "@/hooks/use-guest-login";
import { clearAllStorage } from "@/lib/jotai";
import { chatSearch } from "@/providers/chat-search-provider";
import { useUserLogoutMutation } from "@/query";
import { useDeleteAccount } from "@/query/auth/delete-account";

import { PATH_HOME } from "@/constants";
import styles from "./DeleteAccount.module.scss";

export default function DeleteAccount({
  onCloseModal,
}: {
  onCloseModal: () => void;
}) {
  // State
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [, setToken] = useAtom(tokenAtom);

  // Query
  const deleteAccount = useDeleteAccount();
  const logoutMutation = useUserLogoutMutation();
  const guestLogin = useGuestLogin();

  // Functions
  const handleSubmit = async () => {
    try {
      await deleteAccount.mutateAsync({ password });
    } catch {
      toast.error("Failed to delete account, please ensure your password is correct");
      return;
    }

    try {
      await logoutMutation.mutateAsync();
    } catch {}

    clearAllStorage();
    chatSearch.clear();

    setToken((prev) => ({ ...prev, role: "guest" }));

    await guestLogin();

    toast.success("Account deleted successfully");

    window.location.replace(PATH_HOME);
  };

  return (
    <div className={styles.deleteAccount}>
      <div className={styles.deleteAccount__header}>
        <ArrowLeft onClick={onCloseModal} />
        <span>Delete Account</span>
      </div>
      <div className={styles.deleteAccount__detail}>
        <span>By deleting your account, all your data will be permanently removed and you will lose access to all services and content.</span>
        <span>Please enter your password to proceed with the account deletion.</span>
      </div>
      <div className={clsx(styles.deleteAccount__input, password && styles.deleteAccount__input__filled)}>
        <input value={password} onChange={(e) => setPassword(e.target.value)} type={showPassword ? "text" : "password"} />
        <label htmlFor="password">Password</label>
        <span onClick={() => setShowPassword(!showPassword)} className={styles.deleteAccount__eye}>
          {showPassword ? <Eye /> : <EyeOff />}
        </span>
      </div>
      <button disabled={!password} onClick={handleSubmit} className={styles.deleteAccount__button} type="submit">
        Delete
      </button>
    </div>
  );
}
