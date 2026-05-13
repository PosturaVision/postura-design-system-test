import React, { useState, useCallback, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import styles from "./UploadCard.module.css";
import clsx from "clsx";
import { IconWithoutImage } from "./IconWithoutImage/IconWithoutImage";
import { getVideoThumbnail } from "@/utils/Video";
import { IconAction } from "@/design-system/components/IconAction/IconAction";
import { CloseIcon } from "@/design-system/icons/CloseIcon";
import { validateVideoRequirements } from "@/utils/Video";
import { useTranslation } from "react-i18next";
import { ProgressBar } from "@/design-system/components/ProgressBar/ProgressBar";

export type UploadCardState =
  | "default"
  | "triggered"
  | "active"
  | "video"
  | "error"
  | "hover"
  | "disabled"
  | "uploading"
  | "uploaded";

export type UploadCardFooterStatus = {
  message: string;
  tone: "success" | "error";
};

type UploadCardProps = {
  layout?: "stack" | "inline";
  onDrop?: (files: File[]) => void;
  label?: string;
  required?: boolean;
  cardState?: UploadCardState;
  uploadProgress?: number;
  isUploadError?: boolean;
  /** Sostituisce la label sotto la card in stato `video` (es. validazione durate). */
  footerStatus?: UploadCardFooterStatus | null;
};

export const UploadCard: React.FC<UploadCardProps> = ({
  layout = "stack",
  onDrop,
  label,
  required,
  cardState,
  uploadProgress,
  isUploadError,
  footerStatus,
}) => {
  const [uploadCardState, setUploadCardState] =
    useState<UploadCardState>("default");
  const [file, setFile] = useState<File | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    if (typeof cardState === "string") {
      setUploadCardState(cardState);
    }
  }, [cardState]);

  const isInteractionDisabled =
    uploadCardState === "disabled" ||
    uploadCardState === "uploading" ||
    uploadCardState === "uploaded" ||
    uploadCardState === "video";

  const handleDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (isInteractionDisabled) {
        return;
      }

      const hasFile = acceptedFiles.length > 0;
      if (!hasFile) {
        setUploadCardState("error");
        setFile(null);
        return;
      }

      setIsValidating(true);

      const file = acceptedFiles[0];
      const isValid = await validateVideoRequirements(file);

      setIsValidating(false);

      if (!isValid) {
        setUploadCardState("error");
        setFile(null);
        return;
      }

      setFile(file);
      setUploadCardState("video");
      onDrop?.([file]);
    },
    [onDrop, isInteractionDisabled]
  );

  const { getRootProps, getInputProps, isDragActive, isDragReject } =
    useDropzone({
      onDrop: handleDrop,
      accept: { "video/*": [] },
      multiple: false,
      onDragEnter: () => !isInteractionDisabled && setUploadCardState("active"),
      onDragLeave: () =>
        !isInteractionDisabled && setUploadCardState("default"),
      disabled: isInteractionDisabled,
    });

  const handleMouseEnter = () => {
    if (uploadCardState === "default") {
      setUploadCardState("hover");
    }
  };

  const handleMouseLeave = () => {
    if (uploadCardState === "hover") {
      setUploadCardState("default");
    }
  };

  const stateToLabel = () => {
    switch (uploadCardState) {
      case "default":
        return t("dragOrClick");
      case "triggered":
      case "active":
        return t("dropHere");
      case "video":
        return file ? truncateFileName(file.name.toUpperCase()) : t("noTitle");
      case "error":
        return t("tryAnother");
      case "hover":
        return t("clickToUpload");
      case "disabled":
        return t("notIncludedInUpload");
      case "uploaded":
      case "uploading":
        return "";
      default:
        return "";
    }
  };
  const stateToStatusLabel = (): string => {
    switch (uploadCardState) {
      case "video":
        return t("videoReady");
      case "error":
        return isUploadError ? t("opsUpload") : t("invalidFormat");
      case "uploading":
        return t("common.loading");
      case "uploaded":
        return t("uploadComplete");
      default:
        return "";
    }
  };

  const useFooterOverride =
    footerStatus != null &&
    (uploadCardState === "video" ||
      uploadCardState === "uploading" ||
      uploadCardState === "uploaded");

  const footerForDisplay =
    useFooterOverride && footerStatus ? footerStatus : null;

  const statusText = footerForDisplay
    ? footerForDisplay.message
    : stateToStatusLabel();

  const statusLabelToneClass = footerForDisplay
    ? footerForDisplay.tone === "error"
      ? styles["statusLabel--footerError"]
      : styles["statusLabel--footerSuccess"]
    : styles[`statusLabel--${uploadCardState}`];
  const truncateFileName = (fileName: string) => {
    let length = 20;
    if (!fileName) return "";
    const dotIndex = fileName.lastIndexOf(".");
    if (dotIndex === -1) return fileName; // Nessuna estensione
    const name = fileName.slice(0, dotIndex);
    const ext = fileName.slice(dotIndex); // Include il punto

    if (name.length <= length) {
      return name + ext;
    }
    return name.slice(0, length) + "..." + ext;
  };

  const [thumbnail, setThumbnail] = useState<string | null>(null);

  // Quando file cambia ed è un video, estrai la thumb
  useEffect(() => {
    let thumbnailUrl: string | null = null;

    if (
      file &&
      (uploadCardState === "video" ||
        uploadCardState === "uploading" ||
        uploadCardState === "uploaded")
    ) {
      getVideoThumbnail(file, (url: any) => {
        thumbnailUrl = url;
        setThumbnail(url);
      });
    }

    // Cleanup function to revoke object URL when component unmounts or file changes
    return () => {
      if (thumbnailUrl) {
        URL.revokeObjectURL(thumbnailUrl);
      }
    };
  }, [file, uploadCardState]);

  const uploadCard = clsx(
    styles.uploadCard,
    styles[`uploadCard--${uploadCardState}`],
    footerForDisplay &&
      footerForDisplay.tone === "error" &&
      uploadCardState === "video" &&
      styles["uploadCard--videoDurationError"]
  );

  const videoTip = clsx(
    styles.videoTip,
    styles[`videoLabel--${uploadCardState}`]
  );
  const videoTitle = clsx(
    styles.videoTitle,
    styles[`videoTitle--${uploadCardState}`]
  );
  const labels = clsx(styles.labels, styles[`labels--${uploadCardState}`]);
  const videoThumbnail = clsx(styles.videoThumbnail);
  const iconActions = clsx(styles.iconActions);
  const statusLabel = clsx(styles.statusLabel, statusLabelToneClass);

  return (
    <div style={{ position: "relative" }}>
      <div
        {...getRootProps({
          className: uploadCard,
          onMouseEnter: !isInteractionDisabled ? handleMouseEnter : undefined,
          onMouseLeave: !isInteractionDisabled ? handleMouseLeave : undefined,
          onClick: isInteractionDisabled
            ? (e) => e.preventDefault()
            : undefined,
        })}
      >
        <input
          {...getInputProps()}
          disabled={isValidating || isInteractionDisabled}
        />
        <div className={videoThumbnail}>
          {(uploadCardState === "video" ||
            uploadCardState === "uploading" ||
            uploadCardState === "uploaded") &&
          thumbnail ? (
            <img
              className={videoThumbnail}
              src={thumbnail}
              alt="Anteprima video"
              onError={(e) => {
                // Handle image loading error
                const target = e.target as HTMLImageElement;
                target.style.display = "none";
                setThumbnail(null);
              }}
            />
          ) : (
            <IconWithoutImage uploadCardState={uploadCardState} />
          )}
        </div>

        <div className={labels}>
          {uploadCardState !== "uploading" &&
            uploadCardState !== "uploaded" && (
              <div className={videoTitle}>{label}</div>
            )}
          <div className={videoTip}>{stateToLabel()}</div>
          {(uploadProgress !== undefined || uploadCardState === "uploaded") && (
            <ProgressBar
              progress={
                uploadCardState === "uploaded" ? 100 : uploadProgress ?? 0
              }
            />
          )}
        </div>

        <div className={iconActions}>
          {(uploadCardState === "error" || uploadCardState === "video") && (
            <IconAction
              icon={<CloseIcon />}
              size="s"
              variant="text"
              state="default"
              ghost={true}
              label={t("close")}
              useLabelAsTooltip={true}
              hoverVariant={"negative"}
              onClick={(e) => {
                e.stopPropagation();
                setUploadCardState("default");
                setFile(null);
                onDrop?.([]);
              }}
            />
          )}
        </div>
      </div>
      <div className={statusLabel}>{statusText}</div>
    </div>
  );
};
