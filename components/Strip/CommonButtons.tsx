import React from "react";
import { useTranslation } from "react-i18next";
import { MainButton } from "@ds/components/MainButton/MainButton";
import { ButtonsRow } from "./ButtonsRow";

type ButtonWidth = "default" | "full" | "half";

interface ConfirmDeleteButtonsProps {
  onCancel: () => void;
  onConfirm: () => void;
  confirmLabel?: string;
  cancelLabel?: string;
  buttonWidth?: ButtonWidth;
  className?: string;
  style?: React.CSSProperties;
}

interface SaveExitButtonsProps {
  onCancel: () => void;
  onConfirm: () => void;
  buttonWidth?: ButtonWidth;
  className?: string;
  style?: React.CSSProperties;
}

export const ConfirmDeleteButtons: React.FC<ConfirmDeleteButtonsProps> = ({
  onCancel,
  onConfirm,
  confirmLabel,
  cancelLabel,
  buttonWidth = "half",
  className,
  style,
}) => {
  const { t } = useTranslation();

  return (
    <ButtonsRow
      buttons={[
        <MainButton
          key="cancel"
          label={cancelLabel || t("cancel")}
          onClick={onCancel}
          variant="text"
          width={buttonWidth}
          ghost
        />,
        <MainButton
          key="confirm"
          label={confirmLabel || t("delete")}
          onClick={onConfirm}
          variant="negative"
          width={buttonWidth}
        />,
      ]}
      className={className}
      style={style}
    />
  );
};

export const SaveExitButtons: React.FC<SaveExitButtonsProps> = ({
  onCancel,
  onConfirm,
  buttonWidth = "half",
  className,
  style,
}) => {
  const { t } = useTranslation();

  return (
    <ButtonsRow
      buttons={[
        <MainButton
          key="cancel"
          label={t("exitPopupNegative")}
          onClick={onCancel}
          variant="negative"
          width={buttonWidth}
          ghost
        />,
        <MainButton
          key="confirm"
          label={t("saveAndExit")}
          onClick={onConfirm}
          variant="primary"
          width={buttonWidth}
        />,
      ]}
      className={className}
      style={style}
    />
  );
};

interface CopyButtonsProps {
  onCopy: () => void;
  onCopyAndDelete: () => void;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const CopyButtons: React.FC<CopyButtonsProps> = ({
  onCopy,
  onCopyAndDelete,
  disabled = false,
  className,
  style,
}) => {
  const { t } = useTranslation();

  return (
    <div
      className={`flex flex-row justify-center items-center w-[95%] gap-[1vw] ${
        className || ""
      }`}
      style={style}
    >
      <MainButton
        variant="secondary"
        ghost={true}
        label={t("copyAndDeleteOriginal")}
        disabled={disabled}
        onClick={onCopyAndDelete}
        className="flex-1 max-w-[45%]"
      />
      <MainButton
        variant="primary"
        label={t("copy")}
        disabled={disabled}
        onClick={onCopy}
        className="flex-1 max-w-[45%]"
      />
    </div>
  );
};
