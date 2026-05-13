import { FC, forwardRef } from "react";
import { MainButton } from "@ds/components/MainButton/MainButton";
import styles from "./PopupConfirmDelete.module.css";
import { CloseIcon } from "@ds/icons/CloseIcon";
import { Strip } from "@ds/components/Strip/Strip";
import { ButtonsRow } from "../Strip/ButtonsRow";
import { ConfirmDeleteButtons } from "../Strip/CommonButtons";
import { Popup } from "@components/Popup/Popup";
import { useTranslation } from "react-i18next";
import { SaveExitButtons } from "../Strip/CommonButtons";

interface Task {
  id: string;
  name: string;
}

interface PopupConfirmDeleteProps {
  tasks?: Task[];
  title?: string;
  subtitle?: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmLabel?: string;
  cancelLabel?: string;
}

export const PopupConfirmDelete = forwardRef<any, PopupConfirmDeleteProps>(
  (
    {
      tasks = [],
      title,
      subtitle,
      onConfirm,
      onCancel,
      confirmLabel,
      cancelLabel,
    },
    ref
  ) => {
    const { t } = useTranslation();

    const handleCancel = () => {
      onCancel();
    };

    // Calculate the display name based on number of tasks
    const getDisplayName = () => {
      const validTasks = tasks.filter((task) => task && task.name);

      if (validTasks.length === 0) {
        return "this item";
      } else if (validTasks.length === 1) {
        return validTasks[0].name;
      } else {
        return `${validTasks.length} ${t("selectedTasks")}`;
      }
    };

    // Generate title and subtitle if not provided
    const finalTitle =
      title || t("deleteTasks?").replace("@name", getDisplayName());
    const finalSubtitle =
      subtitle || t("byDeleting").replace("@name", getDisplayName());

    return (
      <Popup ref={ref} onExit={onCancel} {...({} as any)}>
        <div className={styles.overlay} onClick={handleCancel}>
          <div
            className={styles.container}
            onClick={(e) => e.stopPropagation()}
          >
            <Strip label={finalTitle} variant="heading" size="l" noPadding />
            {finalSubtitle && (
              <Strip label={finalSubtitle} variant="text" size="m" noPadding />
            )}
            <Strip noPadding />
            <ConfirmDeleteButtons
              onCancel={handleCancel}
              onConfirm={onConfirm}
              cancelLabel={cancelLabel}
              confirmLabel={confirmLabel}
            />
          </div>
        </div>
      </Popup>
    );
  }
);
