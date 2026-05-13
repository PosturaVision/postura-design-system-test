import React, { useEffect, useRef, useState } from "react";
import { StatusPill } from "../StatusPill/StatusPill";
import { HoverTip } from "../HoverTip/HoverTip";
import { ActionTip } from "../ActionTip/ActionTip";
import { ProgressBar } from "../ProgressBar/ProgressBar";
import { MissingIcon } from "@ds/icons/MissingIcon";
import { TargetIcon } from "@ds/icons/TargetIcon";
import { HourGlassIcon } from "@ds/icons/HourGlassIcon";
import { StarsIcon } from "@ds/icons/StarsIcon";
import { CheckIcon } from "@ds/icons/CheckIcon";
import { PencilIcon } from "@ds/icons/PencilIcon";
import { CrossIconOutline } from "@ds/icons/CrossIconOutline";
import { CircleExclamationIcon } from "@ds/icons/CircleExclamationIcon";
import styles from "./NewStatusColumn.module.css";
import { useTranslation } from "react-i18next";
import { formattaDataInNumeri } from "@/components/FormattaData/FormattaData";
import { PopupApproveVideos } from "@components/PopupApproveVideos/PopupApproveVideos";
import { PopupCreate } from "@components/Popup/Popup";
import { useStateValue } from "@stores/services/StateProvider";
import { fetchDataPresigned } from "@/remote/tasks";
import { LOAD_DATA } from "@/stores/actions/DataAction";
import { DATA_A } from "@/stores/actions/TypeActions";
import { useClerk } from "@clerk/clerk-react";

type NewStatusColumnProps = {
  status?: string;
  header?: boolean;
  className?: string;
  style?: React.CSSProperties;
  task?: any;
  date?: any;
  err?: any;
  issues?: any;
  result?: any; // Prop per il result del task
  overrideStatusName?: string;
  onStatusUpdate?: () => void; // Callback per aggiornare lo status
};

export const statuses = Object.freeze({
  VIDEO_MISSING: "VIDEO_MISSING",
  LOADING: "LOADING",
  QUEUE: "QUEUE",
  PROCESSING: "PROCESSING",
  CHECKING: "CHECKING",
  AUTOMATIC_INVALID: "AUTOMATIC_INVALID",
  INVALID: "INVALID",
  ERROR: "ERROR",
  TO_REVIEW: "TO_REVIEW",
  COMPILE: "COMPILE",
  COMPILED: "COMPILED",
  DRAFT: "DRAFT",
  FINALIZED: "FINALIZED",
});

// --- Tooltip con dettagli errori (OK usare hook qui: è un componente) ---
const IssueTooltip = ({ issues }: { issues: any[] }) => {
  const { t } = useTranslation();

  return (
    <>
      {issues.map((issue, i) => (
        <div key={i} className={styles.issueItem}>
          <p className={styles.issueTitle}>
            {("0" + (i + 1) + " - " + t(`${issue.name}.name`)).toUpperCase()}
          </p>
          <p className={styles.issueDescription}>
            {t(`${issue.name}.description`)}
          </p>
          <p className={styles.issueSolution}>
            {t("solutionLabel")}{" "}
            <span className={styles.issueSolutionText}>
              {t(`${issue.name}.solution`)}
            </span>
          </p>
        </div>
      ))}
    </>
  );
};

// --- Componente che renderizza direttamente StatusPill ---
type StatusContentProps = {
  status?: string;
  detailedIssues?: any[];
  onOpenPopup?: () => void;
  className?: string;
  overrideStatusName?: string;
};

const StatusContent = ({
  status,
  detailedIssues,
  onOpenPopup,
  className,
  overrideStatusName,
}: StatusContentProps) => {
  const { t } = useTranslation();

  switch (status) {
    case statuses.VIDEO_MISSING:
      return (
        <StatusPill
          label={t("missing")}
          iconLeft={<MissingIcon size="1.4063vw" />}
          tipLabel={undefined}
          tip={undefined}
          className={className}
          fontSize="20"
        />
      );

    case statuses.CHECKING:
    case statuses.LOADING:
      return (
        <StatusPill
          label={t("inVerification")}
          iconLeft={<TargetIcon size="1.4063vw" />}
          tipLabel={t("inVerificationPhase")}
          tip={
            <HoverTip
              iconType="info"
              tooltipTitle={t("preliminaryControlInProgress")}
              tooltipLabel={t("preliminaryControlInProgressDescription")}
            />
          }
          className={className}
          fontSize="20"
        />
      );

    case statuses.QUEUE:
      return (
        <StatusPill
          label={t("inQueue")}
          iconLeft={<HourGlassIcon size="1.4063vw" />}
          tipLabel={undefined}
          tip={undefined}
          className={className}
          fontSize="20"
        />
      );

    case statuses.PROCESSING:
      return (
        <StatusPill
          label={t("inProgress")}
          iconLeft={<StarsIcon size="1.4063vw" />}
          tipLabel={undefined}
          tip={undefined}
          className={className}
          fontSize="20"
        />
      );

    case statuses.TO_REVIEW:
      return (
        <StatusPill
          label={overrideStatusName ?? t("toReview")}
          iconLeft={<CheckIcon size="1.4063vw" fill="#6D69F2" />}
          tipLabel={undefined}
          tip={undefined}
          className={className}
          fontSize="20"
        />
      );

    case statuses.COMPILE:
      return (
        <StatusPill
          label={overrideStatusName ?? t("compile")}
          iconLeft={<PencilIcon size="1.4063vw" fill="#E88C3C" />}
          tipLabel={t("requiresCompilation")}
          tip={
            <HoverTip
              iconType="info"
              tooltipLabel={t("videoReadyButManualDataNeeded")}
              tooltipTitle={t("analysisCompleted")}
              variant="warning"
            />
          }
          className={className}
          fontSize="20"
        />
      );

    case statuses.COMPILED:
      return (
        <StatusPill
          label={overrideStatusName ?? t("compiled")}
          iconLeft={<CheckIcon size="1.4063vw" fill="#13BF91" />}
          tipLabel={undefined}
          tip={undefined}
          className={className}
          fontSize="20"
        />
      );

    case statuses.ERROR:
      return (
        <StatusPill
          label={t("errorStatus")}
          iconLeft={<CrossIconOutline size="1.4063vw" fill="#EB5E5E" />}
          tipLabel={t("errorOccurred")}
          tip={
            detailedIssues && detailedIssues.length > 0 ? (
              <HoverTip
                iconType="warning"
                tooltipTitle={t("errorsDetected")}
                tooltipContent={<IssueTooltip issues={detailedIssues} />}
                variant="negative"
              />
            ) : (
              <HoverTip
                iconType="warning"
                tooltipLabel={t("errorOccurred")}
                variant="negative"
              />
            )
          }
          className={className}
          fontSize="20"
        />
      );

    case statuses.AUTOMATIC_INVALID:
    case statuses.INVALID:
      return (
        <StatusPill
          label={t("ineligible")}
          iconLeft={<CircleExclamationIcon size="1.4063vw" fill="#EB5E5E" />}
          tipLabel={t("ineligibleStatus")}
          tip={
            <ActionTip
              iconType="warning"
              variant="negative"
              tooltipLabel={t("ineligibleStatusDescription")}
              onClick={onOpenPopup}
            />
          }
          className={className}
          fontSize="20"
        />
      );
    case statuses.DRAFT:
      return (
        <StatusPill
          label={t("draft")}
          iconLeft={<PencilIcon size="1.4063vw" fill="#E1AF17" />}
          tipLabel={t("draft")}
          tip={undefined}
          className={className}
          fontSize="20"
        />
      );
    case statuses.FINALIZED:
      return (
        <StatusPill
          label={t("finalized")}
          iconLeft={<CheckIcon size="1.4063vw" fill="#13BF91" />}
          tipLabel={undefined}
          tip={undefined}
          className={className}
          fontSize="20"
        />
      );
    default:
      return (
        <StatusPill
          label={t("missing")}
          iconLeft={<MissingIcon size="1.4063vw" />}
          tipLabel={undefined}
          tip={undefined}
          className={className}
          fontSize="20"
        />
      );
  }
};

// --- Componente principale ---
export function NewStatusColumn(props: NewStatusColumnProps) {
  const {
    status,
    header = false,
    className,
    style,
    task,
    date,
    issues,
    result,
    overrideStatusName,
    onStatusUpdate,
  } = props;

  const popupApproveVideosRef = useRef<any>();
  const { session, user } = useClerk();
  const { t } = useTranslation();

  const [detailedIssues, setDetailedIssues] = useState<any[]>([]);
  const [state, dispatch] = useStateValue();
  const [artificialStatus, setArtificialStatus] = useState<string | null>(null);

  const handleOpenPopup = () => {
    if (result && result?.ai?.LEFT) {
      fetchDataPresigned(
        result.ai.LEFT.id ? result.ai.LEFT.id : result.ai.LEFT,
        result.ai.RIGHT.id ? result.ai.RIGHT.id : result.ai.RIGHT,
        "HANDS" in result.ai
          ? result.ai?.HANDS?.id
            ? result.ai.HANDS.id
            : result.ai.HANDS
          : false,
        result,
        state.current_location.ownerCompany
          ? state.current_location.ownerCompany
          : task.ownerCompany,
        (res: any) => {
          dispatch({ type: DATA_A, subtype: LOAD_DATA, action: res });
        },
        user?.publicMetadata?.expertise == "reviewer" ||
          user?.publicMetadata?.expertise == "dataset",
        session
      );
    } else {
      dispatch({ type: DATA_A, subtype: LOAD_DATA, action: false });
    }

    if (popupApproveVideosRef.current) {
      popupApproveVideosRef.current.open();
    }
  };

  useEffect(() => {
    setDetailedIssues(
      issues
        ?.map((issue: any) => state.errors.find((err: any) => err.id === issue))
        .filter(Boolean)
    );
  }, [issues, state.errors]);

  return (
    <>
      <div className={styles.newStatusColumn} style={style}>
        {header ? (
          <p className={styles.headerText}>{t("analysisStatus")}</p>
        ) : (
          <div className={styles.statusContainer}>
            <StatusContent
              status={artificialStatus || status}
              detailedIssues={detailedIssues}
              onOpenPopup={handleOpenPopup}
              className={className}
              overrideStatusName={overrideStatusName}
            />
          </div>
        )}
      </div>

      {/* Popup for AUTOMATIC_INVALID and INVALID status */}
      {(status === statuses.AUTOMATIC_INVALID ||
        status === statuses.INVALID) && (
        // @ts-ignore TODO: fixa a un certo punto
        <PopupCreate
          ref={popupApproveVideosRef}
          title={t("invalidVideosCaption")}
          subtitle={task?.name}
          width="33.7500vw"
          backgroundColor="white"
        >
          <PopupApproveVideos
            task={task}
            popupRef={popupApproveVideosRef}
            onStatusUpdate={onStatusUpdate}
            isInvalid={status === statuses.INVALID}
          />
        </PopupCreate>
      )}
    </>
  );
}
